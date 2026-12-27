// Checks that the Simplified Chinese locale (app/src/i18n/zh.json) covers en.json.
// Run after syncing with upstream:  node scripts/check-zh-i18n.mjs
import { readFileSync } from 'node:fs'

const read = (lang) => JSON.parse(readFileSync(new URL(`../app/src/i18n/${lang}.json`, import.meta.url), 'utf8'))
const flat = (obj, prefix = '', out = {}) => {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === 'object') flat(v, key, out)
    else out[key] = v
  }
  return out
}
const vars = (s) => [...String(s).matchAll(/{{(\w+)}}/g)].map((m) => m[1]).sort().join(',')

const en = flat(read('en'))
const zh = flat(read('zh'))

// i18next picks the "_other" form for every count in Chinese, so zh only needs _other.
const expected = Object.keys(en).filter((k) => !k.endsWith('_one'))
const missing = expected.filter((k) => !(k in zh))
const extra = Object.keys(zh).filter((k) => !(k in en))
const mismatched = expected.filter((k) => k in zh && vars(en[k]) !== vars(zh[k]))
const empty = Object.entries(zh).filter(([, v]) => !String(v).trim()).map(([k]) => k)
const same = expected.filter((k) => k in zh && zh[k] === en[k] && /[A-Za-z]{3}/.test(String(en[k])))

console.log(`en keys: ${Object.keys(en).length}, zh keys: ${Object.keys(zh).length}`)
console.log(`missing in zh: ${missing.length ? missing.join(', ') : '(none)'}`)
console.log(`extra in zh: ${extra.length ? extra.join(', ') : '(none)'}`)
console.log(`placeholder mismatches: ${mismatched.length ? mismatched.join(', ') : '(none)'}`)
console.log(`empty values: ${empty.length ? empty.join(', ') : '(none)'}`)
console.log(`identical to en (should only be brand/URLs): ${same.length ? same.join(', ') : '(none)'}`)

if (missing.length || mismatched.length || empty.length) {
  console.error('\nzh.json is out of date: translate the missing keys and fix the mismatches above.')
  process.exit(1)
}