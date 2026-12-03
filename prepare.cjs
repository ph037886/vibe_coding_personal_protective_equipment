const fs=require('node:fs');
const ini=fs.readFileSync('docs/modes.ini','utf8');
require('./docs/engine.js').parseINI(ini);
fs.writeFileSync('docs/defaults.js','const DEFAULT_INI = '+JSON.stringify(ini)+';\n');
console.log('INI defaults validated and synchronized.');
