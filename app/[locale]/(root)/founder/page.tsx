import FounderBiographyCard from "@/components/Founder/FounderBiographyCard"
import FounderContent from "@/components/Founder/FounderContent"
import FounderHeader from "@/components/Founder/FounderHeader"
import { getPageMetadata } from "@/config/metadata"
import { getFounderCms } from "@/lib/api/server/cms/founder"

export const generateMetadata = () => getPageMetadata("founder")

const FounderPage = async () => {
  const founderCmsRes = await getFounderCms()
  const founderCmsData = founderCmsRes?.data

  const { founderProfile, messageSection, showcaseSection, biographySection } =
    founderCmsData

  return (
    <section className="max-container space-y-5 py-5">
      <FounderHeader data={founderProfile} />
      <FounderBiographyCard section={biographySection} />
      <FounderContent
        messageSection={messageSection}
        showcaseSection={showcaseSection}
      />
    </section>
  )
}

export default FounderPage
