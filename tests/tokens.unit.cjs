const { test } = require('node:test');
const assert = require('node:assert/strict');
const t = require('../tokens/tokens.json');
function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(x => parseInt(x,16)/255).map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4);
  return rgb[0]*.2126 + rgb[1]*.7152 + rgb[2]*.0722;
}
function contrast(a,b) { const l = [luminance(a),luminance(b)].sort((a,b)=>b-a); return (l[0]+.05)/(l[1]+.05); }
for (const [mode,p] of Object.entries(t.color)) {
  test(mode + ' text and status contrast', () => {
    const pairs = [['text','canvas'],['text','surface'],['muted','canvas'],['muted','surface'],['accent','canvas'],['accent','surface'],['accent','soft'],['onAccent','accent'],['success','successBg'],['danger','dangerBg'],['danger','surface']];
    for (const [a,b] of pairs) assert.ok(contrast(p[a],p[b]) >= 4.5, a+'/'+b+' ratio '+contrast(p[a],p[b]).toFixed(2));
  });
  test(mode + ' control and focus contrast', () => {
    for (const a of ['controlBorder','focus']) for (const b of ['canvas','surface']) assert.ok(contrast(p[a],p[b]) >= 3, a+'/'+b+' ratio '+contrast(p[a],p[b]).toFixed(2));
  });
}
