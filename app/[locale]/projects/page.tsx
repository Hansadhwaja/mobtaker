import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import ProjectsList from "@/components/Projects/ProjectsList"
import { getTranslations } from "next-intl/server"

const ProjectsPage = async () => {
  const t = await getTranslations("projects")

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.projects") },
        ]}
        align="left"
      />

      <ProjectsList />
      <CTASection />
    </section>
  )
}

export default ProjectsPage
