import FounderContent from "@/components/Founder/FounderContent"
import FounderHeader from "@/components/Founder/FounderHeader"
import { getFounderCms } from "@/lib/api/server/cms/founder"

const FounderPage = async () => {
  const founderCmsRes = await getFounderCms()
  const founderCmsData = founderCmsRes?.data

  const { founderProfile, messageSection, showcaseSection } = founderCmsData

  return (
    <section className="max-container space-y-5 py-5">
      <FounderHeader data={founderProfile} />
      <FounderContent
        messageSection={messageSection}
        showcaseSection={showcaseSection}
      />
    </section>
  )
}

export default FounderPage
