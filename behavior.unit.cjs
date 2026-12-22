const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = readFileSync(path.join(__dirname,'../js/openui.js'),'utf8');
// DOM doubles test event-handler logic, not native browser behavior.
function element() {
  const attributes = new Map(), listeners = new Map();
  return {
    dataset:{}, textContent:'', hidden:true, validity:{valueMissing:false,typeMismatch:false}, returnValue:'',
    addEventListener(name, fn) { listeners.set(name,fn); },
    fire(name, event={}) { listeners.get(name)?.(event); },
    setAttribute(name,value) { attributes.set(name,value); },
    getAttribute(name) { return attributes.get(name) ?? null; },
    hasAttribute(name) { return attributes.has(name); },
    removeAttribute(name) { attributes.delete(name); },
    focus() { this.focused=true; },
    showModal() { this.open=true; }
  };
}
function setup({dark=false,stored=null,blocked=false}={}) {
  const ids = ['theme-toggle','button-status','example-form','email','email-error','form-status','example-dialog','open-dialog','dialog-status'];
  const els = Object.fromEntries(ids.map(id=>[id,element()]));
  const html = element(), media = element(), action = element();
  media.matches = dark; action.dataset.demoAction='Primary';
  const select = selector=>els[selector.slice(1)];
  els['example-form'].querySelector=select;
  const storage = {getItem(){if(blocked)throw Error('blocked'); return stored;}, setItem(k,v){if(blocked)throw Error('blocked');stored=v;}};
  vm.runInNewContext(source,{document:{documentElement:html,querySelector:select,querySelectorAll:()=>[action]},matchMedia:()=>media,localStorage:storage});
  return {els,html,media,action,stored:()=>stored};
}
test('theme follows system, updates pressed state, and saves override',()=>{
  const {els,html,media,stored} = setup({dark:true});
  assert.equal(html.dataset.theme,'dark');
  assert.equal(els['theme-toggle'].getAttribute('aria-pressed'),'true');
  media.matches=false;media.fire('change');assert.equal(html.dataset.theme,'light');
  els['theme-toggle'].fire('click'); assert.equal(html.dataset.theme,'dark');assert.equal(stored(),'dark');
  media.matches=false;media.fire('change');assert.equal(html.dataset.theme,'dark');
});
test('theme supports stored preferences and blocked storage',()=>{
  const saved=setup({stored:'light',dark:true});assert.equal(saved.html.dataset.theme,'light');
  const blocked=setup({blocked:true});blocked.els['theme-toggle'].fire('click');assert.equal(blocked.html.dataset.theme,'dark');
});
test('button announces activation',()=>{
  const {els,action}=setup();action.fire('click');assert.equal(els['button-status'].textContent,'Primary button activated.');
});
test('form prevents sending, marks errors, focuses invalid field and announces success',()=>{
  const {els}=setup(), email=els.email, form=els['example-form'], error=els['email-error'];
  let prevented=false; const submit=()=>form.fire('submit',{preventDefault(){prevented=true;}});
  email.validity.valueMissing=true;submit();
  assert.ok(prevented);assert.ok(email.focused);assert.equal(email.getAttribute('aria-invalid'),'true');assert.equal(error.hidden,false);
  email.validity.valueMissing=false;email.validity.typeMismatch=true;email.fire('input');
  assert.equal(error.textContent,'Enter a valid email address.');
  email.validity.typeMismatch=false;email.fire('input');assert.equal(error.hidden,true);assert.equal(email.getAttribute('aria-invalid'),null);
  submit();assert.equal(els['form-status'].textContent,'Form is valid. Nothing was sent.');
});
test('dialog opens, resets prior value, announces result and restores trigger focus',()=>{
  const {els}=setup(), dialog=els['example-dialog'], trigger=els['open-dialog'];
  dialog.returnValue='confirmed';trigger.fire('click');assert.equal(dialog.returnValue,'');assert.ok(dialog.open);
  dialog.returnValue='confirmed';dialog.fire('close');assert.equal(els['dialog-status'].textContent,'Confirmed.');assert.ok(trigger.focused);
  trigger.fire('click');dialog.fire('close');assert.equal(els['dialog-status'].textContent,'Dialog dismissed.');
});
