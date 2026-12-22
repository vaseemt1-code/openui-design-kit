const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {})});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:900},colorScheme:'light'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(pathToFileURL(path.join(__dirname,'../index.html')).href);
    const check = async (name, fn) => { await fn(); console.log('PASS: '+name); };
    await check('theme toggle and persistence', async () => {
      const button = page.getByRole('button',{name:'Dark theme'});
      assert.equal(await button.getAttribute('aria-pressed'),'false');
      await button.click();
      assert.equal(await button.getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
      await page.reload();
      assert.equal(await button.getAttribute('aria-pressed'),'true');
      await button.click();
    });
    await check('buttons and disabled state', async () => {
      for (const name of ['Primary','Secondary','Ghost']) {
        await page.getByRole('button',{name,exact:true}).click();
        assert.equal(await page.locator('#button-status').textContent(),name+' button activated.');
      }
      assert.equal(await page.getByRole('button',{name:'Disabled'}).isDisabled(),true);
    });
    await check('form required, email validation, and success', async () => {
      const email = page.getByLabel('Email (required)');
      const submit = page.getByRole('button',{name:'Validate form'});
      await submit.click();
      assert.equal(await email.getAttribute('aria-invalid'),'true');
      assert.equal(await email.evaluate(el=>document.activeElement===el),true);
      await email.fill('invalid');
      await submit.click();
      assert.equal(await page.locator('#email-error').textContent(),'Enter a valid email address.');
      await email.fill('designer@example.com');
      await page.getByLabel('Role').selectOption('Developer');
      await page.getByLabel('Receive updates (demo)').check();
      await submit.click();
      assert.equal(await page.locator('#form-status').textContent(),'Form is valid. Nothing was sent.');
      assert.equal(await email.getAttribute('aria-invalid'),null);
    });
    await check('native disclosure keyboard operation', async () => {
      const summary = page.getByText('What is OpenUI?',{exact:true});
      await summary.focus();
      await page.keyboard.press('Enter');
      assert.equal(await summary.evaluate(el=>el.parentElement.open),true);
      await page.keyboard.press('Space');
      assert.equal(await summary.evaluate(el=>el.parentElement.open),false);
    });
    await check('modal keyboard focus, Escape, confirmation and return focus', async () => {
      const trigger = page.getByRole('button',{name:'Open dialog'});
      await trigger.focus();
      await page.keyboard.press('Enter');
      const modal = page.getByRole('dialog');
      assert.equal(await modal.isVisible(),true);
      assert.equal(await page.evaluate(()=>document.activeElement.textContent.trim()),'Cancel');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(()=>document.activeElement.textContent.trim()),'Confirm');
      await page.keyboard.press('Escape');
      await modal.waitFor({state:'hidden'});
      assert.equal(await trigger.evaluate(el=>document.activeElement===el),true);
      await trigger.click();
      await page.getByRole('button',{name:'Confirm',exact:true}).click();
      assert.equal(await page.locator('#dialog-status').textContent(),'Confirmed.');
    });
    await check('system dark-mode default', async () => {
      await page.evaluate(()=>localStorage.removeItem('openui-theme'));
      await page.emulateMedia({colorScheme:'dark'});
      await page.reload();
      assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    });
    await check('mobile layout without horizontal overflow', async () => {
      for (const width of [320,375,768,1280]) {
        await page.setViewportSize({width,height:900});
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow at '+width);
      }
    });
    assert.deepEqual(errors,[]);
    console.log('PASS: no uncaught browser errors');
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
