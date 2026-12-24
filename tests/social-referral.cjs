const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const vm = require('node:vm')
const root = path.resolve(__dirname, '..')
const cache = new Map()
const memory = () => {
  const map = new Map()
  return { getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value), removeItem: key => map.delete(key) }
}
const window = { localStorage: memory(), sessionStorage: memory(), location: { search: '' } }
function load(relative) {
  const file = path.resolve(root, relative.endsWith('.ts') ? relative : relative + '.ts')
  if (cache.has(file)) return cache.get(file).exports
  const module = { exports: {} }; cache.set(file, module)
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {compilerOptions: {module: ts.ModuleKind.CommonJS}}).outputText
  vm.runInNewContext('(function(require,module,exports){'+code+'\n})', {URL, URLSearchParams, window}, {filename: file})(name => name.startsWith('.') ? load(path.resolve(path.dirname(file), name)) : require(name), module, module.exports)
  return module.exports
}
const { socialProfiles } = load('lib/social-profiles')
const { readSocialSource, getConsentedSocialReferral, withSocialReferral, getEnquiryContext } = load('lib/analytics/social-referral')
const form = 'https://forms.zohopublic.com/presidenciamarq1/form/MAIGeneralEnquiry/formperma/HUvYgLAQSebUY9SSHA_SWGbt9kduvWa3Sz3IC24kGIk'
assert.equal(socialProfiles.length,4)
assert.equal(new Set(socialProfiles.map(p=>p.href)).size,4)
for (const p of socialProfiles) {
  assert.equal(readSocialSource('?utm_source='+p.platform+'&utm_content=example'), p.platform)
  assert.equal(new URL(withSocialReferral(form,p.platform,'/es/residency')).searchParams.get('referrername'),p.platform+'_residency')
}
assert.equal(getEnquiryContext('/zh-hans/residency/real-estate'),'residency')
assert.equal(getEnquiryContext('/fr/real-estate/hacienda-pinilla'),'real_estate')
assert.equal(getEnquiryContext('/insights/second-base-costa-rica'),'insights')
assert.equal(getEnquiryContext('/capital-partners'),'investments')
assert.equal(getEnquiryContext('/unknown-sensitive'), 'general')
assert.equal(readSocialSource('?utm_source=alice%40example.com'),null)
assert.equal(readSocialSource('?utm_source=google'),null)
assert.equal(withSocialReferral(form,null),form)
assert.equal(withSocialReferral('https://example.com/form','facebook'),'https://example.com/form')
assert.equal(withSocialReferral(form,'unverified'),form)
window.location.search='?utm_source=pinterest&utm_campaign=costa_rica_second_base'
assert.equal(getConsentedSocialReferral(),null)
assert.equal(window.sessionStorage.getItem('marques-social-referral-v1'),null)
window.localStorage.setItem('marques-site-analytics-v2','allow')
assert.equal(getConsentedSocialReferral(),'pinterest')
window.location.search=''
assert.equal(getConsentedSocialReferral(),'pinterest')
window.location.search='?utm_source=google'
assert.equal(getConsentedSocialReferral(),null)
window.location.search='?utm_source=linkedin'
assert.equal(getConsentedSocialReferral(),'linkedin')
window.localStorage.setItem('marques-site-analytics-v2','decline')
assert.equal(getConsentedSocialReferral(),null)
assert.equal(window.sessionStorage.getItem('marques-social-referral-v1'),null)
for (const location of ['app/(english)/layout.tsx','app/[locale]/layout.tsx']) assert(fs.readFileSync(path.join(root,location),'utf8').includes('<SocialProfileLinks />'))
assert(fs.readFileSync(path.join(root,'lib/seo.ts'),'utf8').includes('sameAs: socialProfiles.map'))
assert(!fs.readFileSync(path.join(root,'components/enquiry-provider.tsx'),'utf8').includes('generate_lead'), 'Opening an iframe must never count as a submitted lead')
console.log('PASS: verified profiles, localized layouts, consent-gated referral labels, safe persistence/withdrawal, and no false lead event.')
