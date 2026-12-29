import { readFileSync } from "node:fs"

const secondBaseShortlinks = JSON.parse(
  readFileSync(new URL("./lib/config/second-base-shortlinks.json", import.meta.url), "utf8"),
)

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return secondBaseShortlinks
  },
  images: {
    unoptimized: true,
  },
 
}

export default nextConfig
