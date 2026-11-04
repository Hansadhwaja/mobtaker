import Image from "next/image"

import ManagementCard from "./ManagementCard"
import {
  LeadershipSection,
  ManagementSection as ManagementSectionType,
} from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import LeaderShipSection from "./LeaderShipSection"

interface Props {
  leader: LeadershipSection
  management: ManagementSectionType
}

const ManagementSection = async ({ leader, management }: Props) => {
  const [managementTagline, managementTitle, managementDescription] =
    await Promise.all([
      getLocalizedText(management.tagline),
      getLocalizedText(management.title),
      getLocalizedText(management.description),
    ])

  return (
    <section className="overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LeaderShipSection leader={leader} />

        <div className="mx-auto my-12 h-px max-w-3xl bg-border" />

        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-primary uppercase">
            {managementTagline}
          </p>

          <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {managementTitle}
          </h3>

          <p className="mt-4 leading-7 text-muted-foreground">
            {managementDescription}
          </p>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {management.divisions.map((division) => (
            <ManagementCard key={division.id} division={division} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ManagementSection
