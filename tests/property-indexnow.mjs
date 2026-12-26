import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { changes } from "../lib/property-notify.mjs"
const read = path => readFileSync(".next/server/app/"+path,"utf8")
const all = JSON.parse(read("api/property-revisions.body"))
const xml = read("sitemap.xml.body")
const first = Object.keys(all)[0]
assert.equal(changes({},all,xml).length,Object.keys(all).length)
assert.deepEqual(changes(all,all,xml),[])
assert.deepEqual(changes({...all,[first]:"older"},all,xml),["https://marquescr.com"+first])
assert.throws(()=>changes(all,{...all,"/private":all[first]},xml))
assert.throws(()=>changes(all,all,""))
console.log(Object.keys(all).length,"public URLs; no duplicates; only one changed URL submitted in simulation")
