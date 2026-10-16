import type { Company } from "@/types/Company"

export const companyDetails: Company[] = [
  {
    id: "projectsInnovator",
    logo: "/logo/innovator-logo.png",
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
    logo: "/logo/attractive-logo.jpg",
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
    logo: "/logo/medics-logo.png",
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
  red: "bg-red-500/10 text-red-600",
  blue: "bg-blue-500/10 text-blue-600",
  amber: "bg-amber-500/10 text-amber-600",
}
