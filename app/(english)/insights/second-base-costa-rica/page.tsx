import { localizedMetadata } from "@/lib/international-seo"
import { secondBasePath } from "@/lib/insights-copy"
import { EditorialPage } from "../editorial"

export const metadata = localizedMetadata(secondBasePath, "en")

export default function SecondBasePage() {
  return <EditorialPage locale="en" article />
}
