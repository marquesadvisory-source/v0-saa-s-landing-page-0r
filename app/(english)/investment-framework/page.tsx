import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { SiteHeader } from "@/components/site-header"
import { breadcrumbSchema, createMetadata, webPageSchema } from "@/lib/seo"
import { FrameworkExperience } from "./framework-experience"

export const metadata: Metadata = createMetadata({
  title: "MARQUÉS | AXIS™ – Investment Framework",
  description:
    "MARQUÉS | AXIS™ combines investment thesis, risk review and financial planning and analysis (FP&A) to organize real asset investment decisions.",
  path: "/investment-framework",
})

export default function InvestmentFrameworkPage() {
  return <>
    <JsonLd data={[
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Investment Framework", path: "/investment-framework" },
      ]),
      webPageSchema({
        title: "MARQUÉS | AXIS™ – Investment Framework",
        description:
          "MARQUÉS | AXIS™ combines investment thesis, risk review and financial planning and analysis (FP&A) to organize real asset investment decisions.",
        path: "/investment-framework",
      }),
    ]} />
    <SiteHeader />
    <FrameworkExperience />
  </>
}
