
import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"

const metadataNamespaces = {
  home: "homeMetadata",
  about: "aboutMetadata",
  attractive: "attractiveMetadata",
  companyProfile: "companyProfileMetadata",
  contact: "contactMetadata",
  founder: "founderMetadata",
  innovator: "innovatorMetadata",
  investment: "investmentMetadata",
  medics: "medicsMetadata",
  partners: "partnersMetadata",
  projects: "projectsMetadata",
  services: "servicesMetadata",
  serviceDetail: "serviceDetailMetadata",
  shop: "shopMetadata",
  productDetail: "productDetailMetadata",
  login: "loginMetadata",
  register: "registerMetadata",
} as const

type MetadataPage = keyof typeof metadataNamespaces

export async function getLayoutMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata")

  return {
    title: {
      default: t("title"),
      template: `%s | ${t("title")}`,
    },
    description: t("description"),
    applicationName: t("title"),
    keywords: t.raw("keywords"),
    openGraph: {
      type: "website",
      siteName: t("title"),
      title: t("ogTitle"),
      description: t("ogDescription"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription"),
    },
  }
}

export async function getPageMetadata(
  page: MetadataPage
): Promise<Metadata> {
  const t = await getTranslations(metadataNamespaces[page])

  return {
    title: t("title"),
    description: t("description"),
    keywords: t.raw("keywords"),
    openGraph: {
      type: "website",
      title: t("ogTitle"),
      description: t("ogDescription"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription"),
    },
    ...(page === "login" || page === "register"
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  }
}
