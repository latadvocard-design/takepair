const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({headless:true});
  try{
    const p=await browser.newPage({viewport:{width:1440,height:900}});
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    await p.goto(pathToFileURL(path.resolve(__dirname,'../dist/index.html')).href);
    const click=id=>p.locator(id).click();
    const seek=async at=>p.locator('#seek').evaluate((node,value)=>{node.value=String(value);node.dispatchEvent(new Event('input',{bubbles:true}));},at);
    await click('#add');await seek(.4);await click('#add');
    assert.deepEqual(await p.locator('#markers button').allTextContents(),['1','2']);
    assert.equal(await p.locator('#list .item p').count(),0);
    await click('#list .item:first-child .icon');
    await seek(.8);await click('#add');
    assert.deepEqual(await p.locator('#markers button').allTextContents(),['2','3']);
    await seek(0);await click('#markIn');await seek(.5);await click('#markOut');await click('#addA');
    await seek(1);await click('#markIn');await seek(1.5);await click('#markOut');await click('#addB');
    assert.equal(await p.locator('#editDuration').textContent(),'00:01.0');
    await click('#viewResult');
    await p.waitForFunction(()=>document.querySelector('#panelA').hidden&&!document.querySelector('#panelB').hidden);
    await p.waitForFunction(()=>document.querySelector('#now').textContent==='00:01.0'&&document.querySelector('#play').getAttribute('aria-label')==='Воспроизвести');
    await seek(.25);
    assert.equal(await p.locator('#panelA').isVisible(),true);
    await seek(.75);
    assert.equal(await p.locator('#panelB').isVisible(),true);
    await click('#back');assert.equal(Number(await p.locator('#seek').inputValue()),.65);
    await click('#compareMode');assert.equal(await p.locator('#panelA').isVisible(),true);
    assert.equal(await p.locator('#panelB').isVisible(),true);
    assert.deepEqual(errors,[]);
    console.log('Browser smoke passed: numbered markers, sequential playback, cuts, scrubbing and A/B return.');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
