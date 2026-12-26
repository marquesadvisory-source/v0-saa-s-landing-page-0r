const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")

const root = path.resolve(__dirname, "..")
const read = name => fs.readFileSync(path.join(root, name), "utf8")
const pinilla = "app/(english)/real-estate/hacienda-pinilla"
const page = read(pinilla + "/page.tsx") + read(pinilla + "/inventory.ts")
const cards = read(pinilla + "/featured-properties.tsx")
const gallery = read(pinilla + "/property-gallery.tsx")
const raw = read(pinilla + "/pinilla-translations.ts")
const seo = read("lib/international-seo.ts")
const localeRouter = read("app/[locale]/[[...path]]/page.tsx")
const sitemap = read("app/sitemap.ts")

const dictionary = JSON.parse(raw.split("= {")[1].split("\n\nconst index")[0].replace(/^/, "{"))
assert.ok(Object.keys(dictionary).length >= 120, "Complete editorial translation dictionary required")
for (const [key, values] of Object.entries(dictionary)) {
  assert.ok(values.length === 3 && values.every(value => typeof value === "string" && value.trim().length), "Incomplete es/fr/zh-Hans translation: " + key)
}
const keys = [...(page + "\n" + cards + "\n" + gallery + "\n" + read(pinilla + "/homesite-options.tsx")).matchAll(/\bt\("((?:[^"\\]|\\.)*)"\)/g)].map(match => match[1])
for (const key of keys) assert.ok(dictionary[key], "Missing localized string: " + key)

assert.equal([...page.matchAll(/51-\d+\.jpg/g)].length, 28, "Casa Ensueño requires all 28 gallery photos")
assert.equal([...page.matchAll(/64-\d+\.jpg/g)].length, 23, "Villa Senderos requires all 23 gallery photos")
for (const name of ["Casa Ensueño", "Villa Senderos", "El Jaguar", "Las Lapas"]) {
  assert.ok(page.includes(`name: "${name}"`), name + " missing")
}
assert.ok(page.includes('price: "$3,125,000"'))
assert.ok(page.includes('price: "$999,000"'))

const lotsSource = read(pinilla + "/homesite-inventory.ts")
const optionsSource = read(pinilla + "/homesite-options.tsx")
const lotRecords = [...lotsSource.matchAll(/\{ number: (\d+), areaSqm: (\d+), askingUsd: (\d+), phase: "(.*?)" \}/g)]
assert.equal(lotRecords.length, 42, "El Jaguar must include the 42 individually published homesites")
assert.equal(new Set(lotRecords.map(match => Number(match[1]))).size, 42, "All lot numbers must be unique")
assert.equal(Math.min(...lotRecords.map(match => Number(match[3]))), 399000, "Jaguar lowest published asking price")
assert.equal(Math.max(...lotRecords.map(match => Number(match[3]))), 810000, "Jaguar highest published asking price")
assert.ok(read(pinilla + "/catalog-inventory.ts").includes("lapasStartingPriceUsd = 317900"), "Las Lapas must show the current published starting price")
assert.ok(optionsSource.includes("jaguarHomesites.filter") && optionsSource.includes("lot.number"), "The user must be able to compare specific Jaguar lots")
const lapasRecords = [...lotsSource.matchAll(/\{ number: (\d+), areaSqm: (\d+)(?:, askingUsd: (\d+))? \}/g)]
assert.equal(lapasRecords.length, 49, "Las Lapas must offer 49 individually numbered homesites")
assert.equal(new Set(lapasRecords.map(match => Number(match[1]))).size, 49, "All Las Lapas lot numbers must be unique")
assert.ok(lapasRecords.every(match => Number(match[2]) >= 1200 && Number(match[2]) <= 2100), "Las Lapas must have mapped areas, not invented defaults")
assert.ok(lapasRecords.filter(match => match[3]).length < 49, "Do not invent unverified lot prices")
assert.ok(optionsSource.includes('lapasHomesites') && optionsSource.includes('lapasOptions.map') && optionsSource.includes('Las Lapas numbered 49-lot masterplan'), "Individual Las Lapas options and plan are required")
assert.ok(optionsSource.includes("individual pricing and availability may change"), "Pricing must remain indicative")
assert.ok(!optionsSource.includes("reproduced from the published Hacienda Pinilla") && !optionsSource.includes("third-party brokerage listing"), "Buyer-facing copy must not direct shoppers to source listings")
assert.ok(cards.includes("<HomesiteOptions"), "Homesite choices must appear within the existing popup")

const catalog = read(pinilla + "/catalog-inventory.ts")
const catalogGalleries = [...catalog.matchAll(/images: officialGallery\("([^"]+)",([^)]*)\)/g)]
assert.equal(catalogGalleries.length, 19, "New Hacienda Pinilla residences require individual galleries")
assert.equal(new Set(catalogGalleries.map(([, name]) => name)).size, catalogGalleries.length)
for (const [, name, photos] of catalogGalleries) {
  const propertyIds = [...photos.matchAll(/"(\d+)\/[^"]+"/g)].map(([, id]) => id)
  assert.ok(propertyIds.length > 1 && new Set(propertyIds).size === 1, "Use multiple photos from the correct property: " + name)
}
const expandedDescriptions = [...catalog.matchAll(/description: "([^"]+)",\s*narrative: \["([^"]+)"\]/g)]
assert.equal(expandedDescriptions.length, catalogGalleries.length, "Each new property needs an expanded description")
for (const [, summary, description] of expandedDescriptions) {
  assert.notEqual(description, summary, "The expanded description must add detail to the card summary")
  assert.ok(dictionary[description], "Missing translation for expanded property description: " + description)
}
assert.ok(cards.indexOf('id="pinilla-property-description"') > 0 &&
  cards.indexOf('id="pinilla-property-description"') < cards.indexOf("className={styles.dialogGallery}"),
  "The description must be visible before the gallery in the property dialog")
assert.ok(page.includes("...additionalProperties"), "The new residences must use the same featured-property grid")
assert.ok(page.includes("FeaturedPropertyCards opportunities={localizedOpportunities} locale={locale}"))
assert.ok(cards.includes("<dialog"), "Property details must remain in modals")
assert.ok(cards.includes('pinillaText'), "Dialog controls must be translated")
assert.ok(page.includes('pinillaImageAlt'), "Gallery photo alts must be localized")
assert.ok(page.includes("JsonLd"), "Page needs structured data")
assert.ok(page.includes('webPageSchema'), "Page needs CollectionPage structured data")
assert.ok(page.includes('"ItemList"'), "The inventory must be represented in JSON-LD")

assert.ok(seo.includes('"/real-estate/hacienda-pinilla"'), "Localized metadata missing")
assert.ok(localeRouter.includes('HaciendaPinillaPage locale={locale}'), "Translated pages must be server-rendered in their locale")
assert.ok(sitemap.includes("localizedRoutes"), "Sitemap must include the localized route allowlist")
for (const key of ["en:", "es:", "fr:", '"zh-cn":']) assert.ok(seo.includes(key))
assert.ok(!/href=\{?["'`]https:\/\/www\.haciendapinilla\.com\/real-estate/.test(page + cards), "Buyer links must not redirect to the developer")
assert.ok(read("app/(english)/layout.tsx").includes("isNonProductionDeployment"), "Previews must be noindex")
console.log("Hacienda Pinilla: four-language, gallery, SEO and referral route checks passed.")
