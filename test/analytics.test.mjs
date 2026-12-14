import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {analyticsMarkup} from '../scripts/analytics.mjs';
const origin='https://hobbipedia.antonbase.com', id='G-TEST123';
function simulate(url,gpc=false){
 const scripts=[],window={};
 const document={referrer:'https://www.google.com/search?q=private',createElement:()=>({}),head:{appendChild:s=>scripts.push(s)}};
 vm.runInNewContext(analyticsMarkup(origin,id).slice(8,-9),{window,document,location:new URL(url),navigator:{globalPrivacyControl:gpc},URL});
 return {scripts,events:window.dataLayer?.map(args=>Array.from(args))??[]};
}
test('no identifier or wrong build origin emits no tag; reject invalid ID',()=>{
 assert.equal(analyticsMarkup(origin,''),'');
 assert.equal(analyticsMarkup('https://preview.pages.dev',id),'');
 assert.throws(()=>analyticsMarkup(origin,'"><script>'),/Invalid/);
});
test('production page view only, removes query and fragment and strips referrer path',()=>{
 const r=simulate(origin+'/search/?q=secret#notes');assert.equal(r.scripts.length,1);
 const config=r.events.find(e=>e[0]==='config')[2],pv=r.events.filter(e=>e[0]==='event');
 assert.equal(config.send_page_view,false);assert.equal(config.allow_ad_personalization_signals,false);
 assert.equal(pv.length,1);assert.equal(pv[0][1],'page_view');assert.equal(pv[0][2].page_location,origin+'/search/');assert.equal(pv[0][2].page_referrer,'https://www.google.com');
 assert.ok(!JSON.stringify(r.events).includes('secret'));assert.ok(!JSON.stringify(r.events).includes('private'));
});
test('preview and global privacy control suppress all telemetry',()=>{
 assert.equal(simulate('https://hobbipedia.pages.dev/').scripts.length,0);assert.equal(simulate(origin+'/',true).scripts.length,0);
});
