import { localizedMetadata } from "@/lib/international-seo"
import { insightsPath } from "@/lib/insights-copy"
import { EditorialPage } from "./editorial"

export const metadata = localizedMetadata(insightsPath, "en")

export default function InsightsPage() {
  return <EditorialPage locale="en" />
}
