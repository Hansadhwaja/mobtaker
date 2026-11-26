"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import useQueryParams from "@/hooks/useQueryParams"

interface CategoryFilterProps {
  categories: {
    value: string
    label: string
  }[]
  activeCategory: string
  allProjectsLabel: string
  totalProjects: number
  projectsLabel: string
}

const CategoryFilter = ({
  categories,
  activeCategory,
  allProjectsLabel,
  totalProjects,
  projectsLabel,
}: CategoryFilterProps) => {
  const { setParam } = useQueryParams()

  const selectedCategoryLabel =
    categories.find((category) => category.value === activeCategory)?.label ||
    allProjectsLabel

  const handleCategoryChange = (value: string | null) => {
    setParam("category", !value || value === "all" ? "" : value)
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <p className="text-sm text-gray-500">
        {totalProjects} {projectsLabel}
      </p>

      <Select
        value={activeCategory || "all"}
        onValueChange={handleCategoryChange}
      >
        <SelectTrigger className="w-full sm:w-[240px]">
          <SelectValue placeholder={allProjectsLabel}>
            {selectedCategoryLabel}
          </SelectValue>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">{allProjectsLabel}</SelectItem>

          {categories.map((category) => (
            <SelectItem key={category.value} value={category.value}>
              {category.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default CategoryFilter
