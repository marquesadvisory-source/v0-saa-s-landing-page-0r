import { slugs } from "../inventory"
import { detailMetadata, PinillaDetail } from "../detail"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => slugs.map(slug => ({ slug }))
export async function generateMetadata({ params }: Props) {
  return detailMetadata((await params).slug, "en")
}
export default async function Page({ params }: Props) {
  return <PinillaDetail slug={(await params).slug} locale="en" />
}
