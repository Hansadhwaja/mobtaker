import type { Company } from "@/types/Company"

export const companyDetails: Company[] = [
  {
    id: "projectsInnovator",
    logo: "/images/innovator/innovator-logo.png",
    horizontalLogo: "/images/innovator/innovator-hor-logo.png",
    heroImg: "/images/innovator/innovator-hero.png",
    aboutImg: "/images/company-image.jpg",
    baseColor: "red",
    link: "/innovator",
    members: [
      {
        id: "member1",
        image: "/images/founder.jpg",
      },
      {
        id: "member2",
        image: "/images/founder.jpg",
      },
    ],
  },
  {
    id: "attractive",
    logo: "/images/attractive/attractive-logo.jpg",
    horizontalLogo: "/images/attractive/attractive-hor-logo.png",
    heroImg: "/images/attractive/attractive-hero.png",
    aboutImg: "/images/company-image.jpg",
    baseColor: "blue",
    link: "/attractive",
    members: [
      {
        id: "member1",
        image: "/images/founder.jpg",
      },
      {
        id: "member2",
        image: "/images/founder.jpg",
      },
    ],
  },
  {
    id: "medicsInnovator",
    logo: "/images/medics/medics-logo.png",
    horizontalLogo: "/images/medics/medics-hor-logo.png",
    heroImg: "/images/medics/medics-hero.png",
    aboutImg: "/images/company-image.jpg",
    baseColor: "red",
    link: "/medics",
    members: [
      {
        id: "member1",
        image: "/images/founder.jpg",
      },
      {
        id: "member2",
        image: "/images/founder.jpg",
      },
    ],
  },
]

export const colorClasses: Record<Company["baseColor"], string> = {
  red: "bg-primary/10 text-primary",
  blue: "bg-blue-800/10 text-blue-900",
}

export const primaryTextClasses: Record<Company["baseColor"], string> = {
  red: "text-primary",
  blue: "text-blue-800",
}

export const primaryButtonClasses: Record<Company["baseColor"], string> = {
  red: "bg-primary text-white hover:bg-primary",
  blue: "bg-blue-800 text-white hover:bg-blue-900",
}

export const navbarClasses: Record<Company["baseColor"], string> = {
  red: "bg-primary text-primary-foreground",
  blue: "bg-blue-800 text-white",
}
