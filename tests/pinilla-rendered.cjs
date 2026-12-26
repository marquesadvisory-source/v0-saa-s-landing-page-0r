// Run after a production build with VERCEL_ENV=production
const fs = require("node:fs")
const assert = require("node:assert/strict")
const read = path => fs.readFileSync(".next/server/app/" + path,"utf8")
const sitemap = read("sitemap.xml.body")
const base = "real-estate/hacienda-pinilla"
const prefixes = ["","es/","fr/","zh-hans/"]
for (const prefix of prefixes) {
  const path = prefix + base
  const list = read(path + ".html").split('<script>self.__next_f.push')[0]
  const files = fs.readdirSync(".next/server/app/" + path).filter(f => f.endsWith(".html"))
  assert.equal(files.length,29)
  const summaries = new Set()
  for (const file of files) {
    const slug = file.slice(0,-5)
    const route = "/" + path + "/" + slug
    const url = "https://marquescr.com" + route
    assert.ok(list.includes('href="' + route + '"'), route)
    assert.ok(sitemap.includes("<loc>" + url + "</loc>"), url)
    const html = read(path + "/" + file)
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), url)
    for (const language of prefixes) assert.ok(html.includes('href="https://marquescr.com/'+language+base+'/'+slug+'"'), route)
    assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(html),route)
    assert.equal((html.match(/<h1[ >]/g)||[]).length,1)
    assert.ok(html.includes('id="pinilla-property-description"'))
    assert.ok(html.includes('property="og:image"'))
    assert.ok(html.includes('"mainEntity":{"@type":"'))
    summaries.add(html.match(/<meta name="description" content="([^"]+)"/)[1])
  }
  assert.equal(summaries.size, files.length)
  console.log(path,files.length,"verified")
}
