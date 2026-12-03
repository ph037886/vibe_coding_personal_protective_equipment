const assert=require('node:assert/strict'),fs=require('node:fs');
const {Engine,parseINI}=require('./docs/engine.js');
const modes=parseINI(fs.readFileSync('./docs/modes.ini','utf8'));
let checks=0;function run(mode,tokens){const e=new Engine(modes[mode]);for(const t of tokens){assert.equal(e.act(t).valid,true,t);checks++;}assert.deepEqual(e.missing(),[]);return e;}
run(0,['on:n95','on:latex','on:shoe','on:coverall','on:goggles','on:rubber','finish']);
run(0,['on:n95','on:latex','on:shoe','on:gown','on:cap','on:shield','on:rubber','finish']);
run(0,['on:n95','on:latex','on:shoe','on:cap','on:gown','on:shield','on:rubber','finish']);
for(const optional of [[],['on:goggles']]){const e=run(1,['wash','on:surgical','on:cap',...optional,'on:shoe','on:latex','on:gown','on:latex','wash','finish']);assert.equal(e.worn.latex,2);checks++;}
let e=new Engine(modes[0]);assert.equal(e.act('on:shoe').valid,false);assert.equal(e.worn.shoe,1);assert.equal(e.index,0);assert.equal(e.act('off:shoe').valid,false);assert.equal(e.worn.shoe,undefined);e.reset();assert.deepEqual(e.worn,{});assert.equal(e.index,0);checks+=6;
e=new Engine(modes[0]);for(const t of ['on:n95','on:latex','on:shoe','on:gown'])e.act(t);assert.equal(e.act('on:shield').valid,false);assert.ok(e.missing()[0].includes('頭套'));assert.equal(e.act('finish').valid,false);checks+=3;
e=new Engine(modes[1]);for(const t of ['wash','on:surgical','on:cap','on:shoe'])assert.equal(e.act(t).valid,true);assert.equal(e.act('on:goggles').valid,false);checks++;
e=new Engine(modes[0]);e.act('on:n95');const blocked=e.act('on:surgical');assert.equal(blocked.applied,false);assert.equal(e.worn.surgical,undefined);e.act('on:latex');e.act('on:rubber');assert.equal(e.act('off:latex').applied,false);checks+=3;
const custom=parseINI('[mode:test]\ntitle=脫下測試\n1=穿上:頭套\n2=脫下:帽套\n3=完成')[0];e=new Engine(custom);for(const t of ['on:cap','off:cap','finish'])assert.equal(e.act(t).valid,true);assert.equal(e.removed.length,1);checks++;
for(const bad of ['[mode:x]\n1=洗手','[mode:x]\n1=洗手\n3=完成','[mode:x]\n1=穿上:錯字\n2=完成','[mode:x]\n1=洗手\n1=洗手\n2=完成']){assert.throws(()=>parseINI(bad));checks++;}
console.log('PASS: '+checks+' sequence/state assertions; both branches, optional step, double gloves, doffing, invalid actions, restart state and INI validation.');

