import { readFileSync, writeFileSync, existsSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { pathToFileURL } from "node:url"
const origin = "https://marquescr.com"
const key = "b043c632c05c4782af7e77211a9b6d12"
const state = ".indexnow-state.json"
const property = /^\/(?:es\/|fr\/|zh-hans\/)?real-estate\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/

export function changes(previous, current, sitemap) {
  const allowed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]))
  const urls = []
  if (!Object.keys(current).length) throw Error("Empty manifest")
  for (const [path,hash] of Object.entries(current)) {
    if (!property.test(path) || !/^[a-f0-9]{64}$/.test(hash) || !allowed.has(origin + path)) throw Error("Invalid production URL or revision: " + path)
    if (previous[path] !== hash) urls.push(origin + path)
  }
  return urls
}

async function live(path) {
  const r = await fetch(origin + path, {redirect:"error",signal:AbortSignal.timeout(20000)})
  if (r.status !== 200 || r.headers.get("x-robots-tag")?.includes("noindex") && property.test(path)) throw Error(path + " unavailable: " + r.status)
  return r.text()
}

async function run() {
  const previous = existsSync(state) ? JSON.parse(readFileSync(state,"utf8")) : {}
  if (!Object.keys(previous).length && process.env.ALLOW_INITIAL !== "true") throw Error("Missing previous snapshot; check past submissions before initializing")
  const current = JSON.parse(await live("/api/property-revisions"))
  const urls = changes(previous,current,await live("/sitemap.xml"))
  if (urls.length) {
    if ((await live("/"+key+".txt")).trim() !== key) throw Error("Incorrect public key")
    for (let i=0;i<urls.length;i+=4) await Promise.all(urls.slice(i,i+4).map(async url => {
      const html = await live(new URL(url).pathname)
      if (!html.includes('rel="canonical" href="'+url+'"') || /<meta name="robots" content="[^"]*noindex/i.test(html)) throw Error("Not indexable: "+url)
    }))
    console.log("Verified production URLs", urls)
    execFileSync(process.execPath, ["lib/submit-indexnow.mjs", ...urls], {stdio:"inherit",timeout:45000})
  }
  console.log("Changed pages:",urls.length)
  writeFileSync(state,JSON.stringify(current))
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await run()
