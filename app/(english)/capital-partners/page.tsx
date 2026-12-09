import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbSchema, createMetadata, webPageSchema } from "@/lib/seo"
import { pageSeo } from "@/lib/page-seo"
import { CapitalPartnersExperience } from "./capital-partners-experience"
import s from "./capital-partners.module.css"

export const metadata: Metadata = createMetadata(pageSeo["/capital-partners"])

export default function CapitalPartnersPage() {
  return (
    <main className={s.page}>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Capital Partners", path: "/capital-partners" },
          ]),
          webPageSchema(pageSeo["/capital-partners"]),
        ]}
      />

      <SiteHeader />
      <CapitalPartnersExperience />
    </main>
  )
}
