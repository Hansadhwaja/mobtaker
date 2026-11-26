import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import ProjectsList from "@/components/Projects/ProjectsList"
import CategoryFilter from "@/components/Projects/CategoryFilter"
import { getProjectsCms } from "@/lib/api/server/cms/projects"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("projects")

interface ProjectsPageProps {
  searchParams: Promise<{
    category?: string
  }>
}

const ProjectsPage = async ({ searchParams }: ProjectsPageProps) => {
  const t = await getTranslations("projects")
  const { category } = await searchParams

  const projectsDataRes = await getProjectsCms(category)
  const projectsData = projectsDataRes?.data

  if (!projectsData) return null

  const { headerSection } = projectsData

  const [title, description, categories] = await Promise.all([
    getLocalizedText(headerSection.title),
    getLocalizedText(headerSection.description),
    Promise.all(
      headerSection.availableCategories.map(async (item) => ({
        value: item.tag,
        label: await getLocalizedText(item.category),
      }))
    ),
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

      <CategoryFilter
        categories={categories}
        activeCategory={headerSection.activeFilter.category}
        allProjectsLabel={t("filters.allProjects")}
        totalProjects={headerSection.filteredCount}
        projectsLabel={t("filters.projects")}
      />
      <ProjectsList projects={headerSection.projects} />

      <CTASection />
    </section>
  )
}

export default ProjectsPage
