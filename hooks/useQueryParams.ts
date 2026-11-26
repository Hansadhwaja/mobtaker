"use client"

import { useCallback } from "react"
import { useSearchParams } from "next/navigation"
import { usePathname, useRouter } from "@/i18n/navigation"

const PAGE_PARAM = "page"

const useQueryParams = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const updateUrl = useCallback(
    (params: URLSearchParams) => {
      const query = params.toString()

      router.replace(`${pathname}${query ? `?${query}` : ""}`, {
        scroll: false,
      })
    },
    [pathname, router]
  )

  const getParam = useCallback(
    (key: string, defaultValue = "") => {
      return searchParams.get(key) ?? defaultValue
    },
    [searchParams]
  )

  const setParam = useCallback(
    (
      key: string,
      value: string | number | null | undefined,
      resetPage = true
    ) => {
      const params = new URLSearchParams(searchParams.toString())

      if (value === undefined || value === null || value === "") {
        params.delete(key)
      } else {
        params.set(key, String(value))
      }

      if (resetPage && key !== PAGE_PARAM) {
        params.delete(PAGE_PARAM)
      }

      updateUrl(params)
    },
    [searchParams, updateUrl]
  )

  const setMultipleParams = useCallback(
    (
      updates: Record<string, string | number | null | undefined>,
      resetPage = true
    ) => {
      const params = new URLSearchParams(searchParams.toString())

      Object.entries(updates).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") {
          params.delete(key)
        } else {
          params.set(key, String(value))
        }
      })

      if (resetPage) {
        params.delete(PAGE_PARAM)
      }

      updateUrl(params)
    },
    [searchParams, updateUrl]
  )

  const removeParam = useCallback(
    (key: string) => {
      const params = new URLSearchParams(searchParams.toString())
      params.delete(key)

      updateUrl(params)
    },
    [searchParams, updateUrl]
  )

  const clearParams = useCallback(() => {
    router.replace(pathname, { scroll: false })
  }, [pathname, router])

  return {
    getParam,
    setParam,
    setMultipleParams,
    removeParam,
    clearParams,
    searchParams,
  }
}

export default useQueryParams
