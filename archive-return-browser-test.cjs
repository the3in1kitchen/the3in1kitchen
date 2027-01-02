'use strict';
const {chromium} = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  try {
    for (const width of [320, 1280]) {
      const page = await browser.newPage({viewport:{width,height:840},hasTouch:width===320,serviceWorkers:'block'});
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.setDefaultTimeout(6000);
      await page.route('**/*', route => {
        const u = new URL(route.request().url());
        const path = '.' + u.pathname + (u.pathname.endsWith('/') ? 'index.html' : '');
        return u.hostname === 'localhost' && fs.existsSync(path) ? route.fulfill({path}) : route.abort();
      });
      for (const [path,n] of [['/en/recipes/',320],['/es/recetas/',88],['/pt/receitas/',88]]) {
        const address = 'https://localhost' + path;
        await page.goto(address);
        const fields = page.locator('.en-fields select');
        const results = page.locator('.en-recipe-link:not([hidden])');
        const submit = page.locator('button[type="submit"]');
        const reset = page.locator('button[type="reset"]');
        const choices = () => fields.evaluateAll(nodes => nodes.map(n => n.value));
        const advancedChoices = () => page.locator('.archive-advanced-fields select').evaluateAll(nodes=>nodes.map(n=>n.value));
        const hrefs = () => results.evaluateAll(nodes => nodes.map(n => n.getAttribute('href')));
        const roundTrip = async () => {
          const expected = await hrefs(), draft = await choices(), advancedDraft=await advancedChoices();
          const card = results.nth(Math.floor(expected.length / 2));
          await card.evaluate(node => node.scrollIntoView({block:'center',behavior:'instant'}));
          const href = await card.getAttribute('href'), y = (await card.boundingBox()).y;
          await page.evaluate(() => history.replaceState({...history.state, testMarker:1}, ''));
          if (width === 320) await card.tap(); else await card.press('Enter');
          await page.waitForURL('https://localhost' + href);
          await page.goBack();
          await page.waitForFunction(h => document.activeElement.getAttribute('href') === h, href);
          assert.equal(page.url(), address);
          assert.deepEqual(await choices(),draft);
          assert.deepEqual(await advancedChoices(),advancedDraft);
          assert.deepEqual(await hrefs(),expected);
          assert(Math.abs((await card.boundingBox()).y-y) < 3);
          assert.deepEqual(await page.evaluate(() => history.state),{testMarker:1});
        };
        assert.equal(await results.count(),n);
        await fields.last().selectOption('group-asia');
        await submit.click();
        assert.equal(await results.count(), n === 320 ? 11 : 10);
        await fields.last().selectOption('group-turkiye');
        await roundTrip();
        await submit.click();
        assert.equal(await results.count(), n === 320 ? 13 : 11);
        const ids = (await results.first().getAttribute('data-ingredients')).split(' ');
        for (let i=0;i<3;i++) await fields.nth(i).selectOption(ids[i]);
        await submit.click();
        assert(await results.count() > 0);
        await roundTrip();
        await fields.nth(1).selectOption(ids[0]);
        await submit.click();
        assert.equal(await results.count(),0);
        await reset.click();
        await page.waitForFunction(n => document.querySelectorAll('.en-recipe-link:not([hidden])').length===n,n);
        await roundTrip();
        assert.deepEqual(await choices(),['','','','']);
        const query = page.locator('#archive-term');
        const [term, id] = path.startsWith('/es') ? ['AVENA, platano','banana'] :
          path.startsWith('/pt') ? ['CANELA maca','apple'] : ['CINNAMON, apple','apple'];
        assert(await query.isVisible());
        assert(await query.evaluate(el => el.labels.length === 1 && el.getBoundingClientRect().height >= 44));
        await query.fill(term);
        await query.press('Enter');
        assert(await page.locator('.en-filter [role=status]').evaluate(el =>
          el === document.activeElement && el.getBoundingClientRect().bottom <= innerHeight));
        const textHits = await hrefs();
        assert(textHits.length > 0 && textHits.length < n);
        await fields.first().selectOption(id);
        await submit.click();
        assert(await results.count() > 0);
        assert(await results.evaluateAll((nodes,key)=>nodes.every(node=>node.dataset.ingredients.split(' ').includes(key)),id));
        await query.fill('unsent');
        await roundTrip();
        assert.equal(await query.inputValue(),'unsent');
        await submit.click();
        assert.equal(await results.count(),0);
        assert.equal(page.url(),address);
        await reset.click();
        await page.waitForFunction(n => document.querySelectorAll('.en-recipe-link:not([hidden])').length===n,n);
        assert.equal(await query.inputValue(),'');
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        console.log('PASS localized query, accents, conjunction, clearing, unsent edits',path,width);
        const advanced = page.locator('.archive-advanced');
        if(!await advanced.evaluate(el=>el.open))await advanced.locator('summary').click();
        await page.locator('#archive-category').selectOption('breakfast');
        await page.locator('#archive-time').selectOption('15');
        await query.fill(path.startsWith('/es')?'avena':path.startsWith('/pt')?'aveia':'oats');
        await submit.click();
        assert(await results.count()>0);
        assert(await results.evaluateAll(nodes=>nodes.every(card=>card.dataset.category==='breakfast'&&Number(card.dataset.minutes)<=15&&card.dataset.ingredients.split(' ').includes('oats'))));
        assert.equal((await advanced.locator('[data-active-filters]').textContent()).trim(),'(2)');
        await page.locator('#archive-time').selectOption('10');
        await roundTrip();
        assert.equal(await page.locator('#archive-time').inputValue(),'10');
        await submit.click();
        assert(await results.evaluateAll(nodes=>nodes.every(card=>Number(card.dataset.minutes)<=10)));
        await reset.click();
        await page.waitForFunction(n=>document.querySelectorAll('.en-recipe-link:not([hidden])').length===n,n);
        assert.deepEqual(await advancedChoices(),['','']);
        assert(await advanced.locator('[data-active-filters]').isHidden());
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        console.log('PASS category and duration, query combination, history and reset',path,width);
        assert.deepEqual(errors,[]);
        console.log('PASS filter, draft, three ingredients, back focus, scroll, reset',path,width);
      }
      await page.close();
    }
    const noJS = await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:840}});
    await noJS.route('**/*', route => {
      const u = new URL(route.request().url());
      const path = '.' + u.pathname + (u.pathname.endsWith('/') ? 'index.html' : '');
      return u.hostname === 'localhost' && fs.existsSync(path) ? route.fulfill({path}) : route.abort();
    });
    for (const [path,n] of [['/en/recipes/',320],['/es/recetas/',88],['/pt/receitas/',88]]) {
      await noJS.goto('https://localhost' + path);
      assert(await noJS.locator('form.en-filter').isHidden());
      assert.equal(await noJS.locator('a.en-recipe-link:visible').count(),n);
      await noJS.locator('a.en-recipe-link').first().click();
      assert(await noJS.locator('article h1').isVisible());
      console.log('PASS without scripts: native recipe links, no inert filter',path);
    }
    await noJS.close();
  } finally { await browser.close(); }
})().catch(e => {console.error(e);process.exitCode=1});
