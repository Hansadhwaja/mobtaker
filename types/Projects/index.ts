import type { Status } from ".."

export type ProjectTranslationKey =
  | "smartCity"
  | "digitalTransformation"
  | "sustainableEnergy"
  | "communityDevelopment"
  | "innovationResearch"
  | "digitalLearning"

export type Project = {
  id: number
  translationKey: ProjectTranslationKey
  image: string
  status: Status
}

export type ProjectCardData = Omit<Project, "translationKey"> & {
  title: string
  category: string
  description: string
}
