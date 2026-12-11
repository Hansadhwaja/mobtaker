import { LeadershipSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import LeaderCard from "./LeaderCard"

interface Props {
  leader: LeadershipSection
}

const LeaderShipSection = async ({ leader }: Props) => {
  const leadershipTagline = await getLocalizedText(leader.tagline)

  return (
    <div>
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {leadershipTagline}
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {leader.leaders.map((leader) => (
          <LeaderCard key={leader.id} leader={leader} />
        ))}
      </div>
    </div>
  )
}

export default LeaderShipSection
