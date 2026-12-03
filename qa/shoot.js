const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 const errs=[];
 const run=async(name,vw,vh,fn)=>{ const ctx=await b.newContext({viewport:{width:vw,height:vh}}); const p=await ctx.newPage();
   p.on('console',m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(`[${name}] ${m.type()}: ${m.text().slice(0,300)}`); }); p.on('pageerror',e=>errs.push(`[${name}] PAGEERROR: ${e.message.slice(0,300)}`));
   await p.goto('file:///tmp/h/index.html'); await p.waitForTimeout(400); await fn(p); await ctx.close(); };
 const S=(p,n)=>p.screenshot({path:`/tmp/shots/${n}.png`});
 await run('desktop',1440,900,async(p)=>{
   await p.waitForTimeout(4200); await S(p,'01-intro');
   await p.click('.enter'); await p.waitForTimeout(500); await S(p,'02-leaving'); await p.waitForTimeout(1400);
   await p.evaluate(()=>window.__store.getState().goTo(8)); await p.waitForTimeout(1600); await S(p,'03-ch8');
   await p.click('.dock >> text=Chart'); await p.waitForTimeout(1300); await S(p,'04-ch8-chart');
   await p.click('.dock >> text=Quiz'); await p.waitForTimeout(500); await S(p,'05-ch8-quiz-blur');
   await p.click('.opt >> nth=1'); await p.waitForTimeout(600); await S(p,'06-ch8-answered');
   await p.keyboard.press('e'); await p.waitForTimeout(700); await S(p,'07-exp-compare');
   for(const [t,n] of [['Population map','08-exp-map'],['Time machine','09-exp-time'],['Explorer','10-exp-scatter'],['Migration','11-exp-migration'],['Data & methods','12-exp-methods']]){ await p.click(`.tabs >> text=${t}`); await p.waitForTimeout(700); await S(p,n); }
   await p.click('.tabs >> text=Time machine'); await p.click('.play'); await p.waitForTimeout(600); await p.click('.play'); await p.click('.tabs >> text=Explorer'); await p.selectOption('.view select >> nth=0','pop'); await p.waitForTimeout(300);
   await p.click('.close'); await p.waitForTimeout(400);
   await p.evaluate(()=>window.__store.getState().goTo(14)); await p.waitForTimeout(1500); await p.click('.dock >> text=Assumptions'); await p.waitForTimeout(500); await S(p,'13-ch14-assumptions');
   await p.evaluate(()=>window.__store.getState().goTo(9)); await p.waitForTimeout(1500); await S(p,'14-ch9-wipe');
   await p.keyboard.press('d'); await p.waitForTimeout(3500); await S(p,'15-director');
   await p.keyboard.press('Escape'); await p.waitForTimeout(500);
   await p.keyboard.press('c'); await p.waitForTimeout(500); await S(p,'16-menu'); await p.keyboard.press('Escape'); await p.keyboard.press('?'); await p.waitForTimeout(500); await S(p,'17-help'); await p.keyboard.press('Escape');
   await p.evaluate(()=>window.__store.getState().goTo(15)); await p.waitForTimeout(1500); await S(p,'18-ch15'); await p.click('text=Sources & data notes'); await p.waitForTimeout(400); await S(p,'19-refs');
 });
 await run('mobile',390,844,async(p)=>{
   await p.waitForTimeout(4200); await S(p,'20-m-intro'); await p.click('.enter'); await p.waitForTimeout(1800);
   await p.evaluate(()=>window.__store.getState().goTo(10)); await p.waitForTimeout(1500); await S(p,'21-m-ch10');
   await p.click('.dock >> text=Chart'); await p.waitForTimeout(1200); await S(p,'22-m-chart');
   await p.evaluate(()=>{window.__store.getState().set({explorer:true})}); await p.waitForTimeout(800); await S(p,'23-m-explorer'); await p.click('.tabs >> text=Population map'); await p.waitForTimeout(600); await S(p,'24-m-map');
 });
 await run('tablet',1024,768,async(p)=>{ await p.waitForTimeout(500); await p.click('.enter'); await p.waitForTimeout(2000); await p.evaluate(()=>window.__store.getState().goTo(4)); await p.waitForTimeout(1500); await S(p,'25-t-ch4'); });
 console.log(errs.length?errs.join('\n'):'NO CONSOLE ERRORS'); await b.close();
})().catch(e=>{console.error('SCRIPT FAIL',e.message);process.exit(1)});
