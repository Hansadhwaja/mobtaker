"use client"

import { useMemo } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SlidersHorizontal, X } from "lucide-react"
import useQueryParams from "@/hooks/useQueryParams"
import SearchInput from "@/components/common/Input/SearchInput"

type FilterOption = {
  value: string
  label: string
  count?: number
}

type FilterGroup = {
  key: string
  label: string
  options: FilterOption[]
}

type ProductFilters = {
  divisions?: FilterOption[]
  categories?: FilterOption[]
  productTypes?: FilterOption[]
  dosageForms?: FilterOption[]
  manufacturers?: FilterOption[]
}

type ShopFiltersProps = {
  filters: ProductFilters
}

const ShopFilters = ({ filters }: ShopFiltersProps) => {
  const { getParam, setParam, clearParams } = useQueryParams()

  const groups: FilterGroup[] = useMemo(
    () => [
      {
        key: "category",
        label: "Categories",
        options: filters.categories ?? [],
      },
      {
        key: "productType",
        label: "Product Type",
        options: filters.productTypes ?? [],
      },
      {
        key: "dosageForm",
        label: "Dosage Forms",
        options: filters.dosageForms ?? [],
      },
      {
        key: "manufacturer",
        label: "Manufacturers",
        options: filters.manufacturers ?? [],
      },
    ],
    [filters]
  )

  const getSelectedValues = (key: string) => {
    return getParam(key).split(",").filter(Boolean)
  }

  const toggleFilter = (key: string, value: string) => {
    const selectedValues = getSelectedValues(key)

    const updatedValues = selectedValues.includes(value)
      ? selectedValues.filter((item: string) => item !== value)
      : [...selectedValues, value]

    setParam(key, updatedValues.length ? updatedValues.join(",") : null)
  }

  const activeFilterCount = groups.reduce((count, group) => {
    return count + getSelectedValues(group.key).length
  }, 0)

  return (
    <aside className="w-full rounded-xl border bg-background p-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4" />
          <h3 className="font-semibold">Filters</h3>

          {activeFilterCount > 0 && (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              {activeFilterCount}
            </span>
          )}
        </div>

        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearParams}
            className="h-auto px-2 text-xs text-muted-foreground"
          >
            Clear all
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <SearchInput param="search" placeholder="Search products..." />
      </div>

      {/* Filter Groups */}
      <Accordion
        multiple
        defaultValue={groups.map((group) => group.key)}
        className="w-full"
      >
        {groups.map((group) => {
          const selectedValues = getSelectedValues(group.key)

          const visibleOptions = group.options.filter((option) =>
            option.label
              .toLowerCase()
              .includes(getParam("filterSearch").toLowerCase())
          )

          return (
            <AccordionItem key={group.key} value={group.key}>
              <AccordionTrigger className="py-3 text-sm font-medium">
                <div className="flex items-center gap-2">
                  {group.label}

                  {selectedValues.length > 0 && (
                    <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-xs text-primary">
                      {selectedValues.length}
                    </span>
                  )}
                </div>
              </AccordionTrigger>

              <AccordionContent>
                <div className="space-y-3 pb-2">
                  {visibleOptions.length === 0 ? (
                    <p className="text-xs text-muted-foreground">
                      No filters found.
                    </p>
                  ) : (
                    visibleOptions.map((option) => {
                      const checked = selectedValues.includes(option.value)

                      return (
                        <div
                          key={option.value}
                          className="flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2">
                            <Checkbox
                              id={`${group.key}-${option.value}`}
                              checked={checked}
                              onCheckedChange={() =>
                                toggleFilter(group.key, option.value)
                              }
                            />

                            <Label
                              htmlFor={`${group.key}-${option.value}`}
                              className="cursor-pointer text-sm font-normal"
                            >
                              {option.label}
                            </Label>
                          </div>

                          {option.count !== undefined && (
                            <span className="text-xs text-muted-foreground">
                              {option.count}
                            </span>
                          )}
                        </div>
                      )
                    })
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </aside>
  )
}

export default ShopFilters
