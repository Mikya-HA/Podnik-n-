const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);for(const id of ['backup','restore','jobStatement','appVersion'])assert.equal(ids.filter(x=>x===id).length,1,id);
assert.match(html,/AES-GCM/);assert.match(html,/PBKDF2/);
assert.match(html,/id="settings"[\s\S]*id="backup"/);
new vm.Script(fs.readFileSync('service-worker.js','utf8'));
console.log('Static smoke tests passed');

assert.match(html, /id="home">(?:(?!<\/section>)[\s\S])*?id="jobStatement"/);
assert.doesNotMatch(html.match(/id="reports">[\s\S]*?<\/section>/)[0], /id="jobStatement"/);
