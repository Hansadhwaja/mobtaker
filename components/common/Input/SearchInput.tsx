"use client"

import { useState, useEffect } from "react"
import { Search } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { cn } from "@/lib/utils"
import useQueryParams from "@/hooks/useQueryParams"
import { useDebounce } from "@/hooks/useDebounce"

type SearchInputProps = {
  placeholder?: string
  className?: string
  param?: string
  debounceDelay?: number
}

const SearchInput = ({
  placeholder = "Search...",
  className = "max-w-md",
  param = "search",
  debounceDelay = 500,
}: SearchInputProps) => {
  const { getParam, setMultipleParams } = useQueryParams()

  const urlSearch = getParam(param, "")
  const [search, setSearch] = useState(urlSearch)

  const debouncedSearch = useDebounce(search, debounceDelay)

  useEffect(() => {
    if (debouncedSearch === urlSearch) return

    setMultipleParams({
      [param]: debouncedSearch || null,
      page: 1,
    })
  }, [debouncedSearch, urlSearch, param, setMultipleParams])

  return (
    <InputGroup className={cn("w-full", className)}>
      <InputGroupAddon>
        <Search className="size-4 text-muted-foreground" />
      </InputGroupAddon>

      <InputGroupInput
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
        className="text-xs"
      />
    </InputGroup>
  )
}

export default SearchInput
