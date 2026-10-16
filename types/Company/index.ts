export type CompanyMember = {
  id: string
  image: string
}

export type Company = {
  id: "projectsInnovator" | "attractive" | "medicsInnovator"
  logo: string
  baseColor: "red" | "amber" | "blue"
  link: string
  members: CompanyMember[]
}
