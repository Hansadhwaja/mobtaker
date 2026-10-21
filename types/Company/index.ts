export interface CompanyMember {
  id: string
  image: string
}

export interface Company {
  id: "projectsInnovator" | "attractive" | "medicsInnovator"
  logo: string
  horizontalLogo: string
  heroImg: string
  aboutImg: string
  baseColor: "red" | "blue"
  link: string
  members: CompanyMember[]
}
