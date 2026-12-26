# Property notifications

The GitHub workflow checks production after relevant pushes and production deployment events, with a daily fallback at 13:17 UTC. It compares public property revisions against its last accepted snapshot. Only changed, live, canonical URLs listed in the production sitemap are sent. Initial rollout covers the four Hacienda Pinilla catalogs and their detail pages. Removed pages are excluded and should be checked manually. No submissions during build or preview.

If the cache is evicted the job stops. Inspect recent Bing submissions before manually enabling initialize, which re-baselines all current public properties. A 202 response is pending key verification. Acceptance is not indexing. For other public pages, verify production and the root key, then use node lib/submit-indexnow.mjs with explicit canonical URLs.

Tests after a production build: node tests/property-indexnow.mjs and node tests/pinilla-rendered.cjs.
