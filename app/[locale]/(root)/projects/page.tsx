import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import ProjectsList from "@/components/Projects/ProjectsList"
import { getProjectsCms } from "@/lib/api/server/cms/projects"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("projects")

const ProjectsPage = async () => {
  const t = await getTranslations("projects")
  const projectsDataRes = await getProjectsCms()
  const projectsData = projectsDataRes?.data

  const { headerSection } = projectsData

  const [title, description] = await Promise.all([
    getLocalizedText(headerSection.title),
    getLocalizedText(headerSection.description),
  ])

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.projects") },
        ]}
        align="left"
      />

      <ProjectsList projects={headerSection.projects} />
      <CTASection />
    </section>
  )
}

export default ProjectsPage
