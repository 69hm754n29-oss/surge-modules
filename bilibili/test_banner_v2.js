const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const generated = fs.readFileSync(__dirname + '/bilibili.allinone.js', 'utf8');
const sourcesMatch = generated.match(/^const BILI_SOURCES = (.*);$/m);
assert(sourcesMatch, 'generated BILI_SOURCES object is missing');
const sources = JSON.parse(sourcesMatch[1]);
assert(!sources.kk.includes('r.modular_vip_section=void 0'), 'embedded enhancer deletes modular VIP banner');

const start = generated.indexOf('function trimMine(');
const end = generated.indexOf('\nfunction doneResponse', start);
assert(start >= 0 && end > start, 'trimMine function is missing');
const context = { opts: { '创作中心': '0' }, log: { log() {} } };
vm.createContext(context);
vm.runInContext(generated.slice(start, end) + '\nthis.trimMine = trimMine;', context);

const payload = {
  code: 0,
  data: {
    sections_v2: [{ items: [
      { uri: 'bilibili://user_center/download' },
      { uri: 'bilibili://user_center/history' },
      { uri: 'bilibili://user_center/favourite?version=2' },
      { uri: 'bilibili://user_center/watch_later_v2' },
      { uri: 'bilibili://user_center/setting' },
      { uri: 'bilibili://unrelated' },
    ] }],
    use_modular_vip_section: true,
    modular_vip_section: { marker: 'member-benefit-banner' },
    vip_section: { remove: true },
    vip_section_v2: { remove: true },
    live_tip: { remove: true },
    answer: { remove: true },
  },
};
const out = context.trimMine({ body: JSON.stringify(payload) }, false);
const data = JSON.parse(out.body).data;
assert.deepStrictEqual(JSON.parse(JSON.stringify(data.modular_vip_section)), { marker: 'member-benefit-banner' });
assert.strictEqual(data.use_modular_vip_section, true);
for (const key of ['vip_section', 'vip_section_v2', 'live_tip', 'answer']) assert(!(key in data), key + ' should remain filtered');
assert.strictEqual(data.sections_v2.flatMap(s => s.items).length, 5, 'service filtering changed');
console.log('PASS: modular member banner preserved; legacy sections and unrelated services remain filtered.');
