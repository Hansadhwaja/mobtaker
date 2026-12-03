import { LeadershipSection } from "@/types"
import { getImageUrl } from "@/utils/image"
import { getLocalizedText } from "@/utils/language/localization"
import Image from "next/image"

interface Props {
  leader: LeadershipSection
}

const LeaderShipSection = async ({ leader }: Props) => {
  const [leadershipTagline, leadershipTitle, leadershipDescription, leaders] =
    await Promise.all([
      getLocalizedText(leader.tagline),
      getLocalizedText(leader.title),
      getLocalizedText(leader.description),
      Promise.all(
        leader.leaders.map(async (item) => ({
          id: item.id,
          name: await getLocalizedText(item.name),
          role: await getLocalizedText(item.role),
          image: item.image,
        }))
      ),
    ])
  return (
    <div>
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-primary uppercase">
          {leadershipTagline}
        </p>

        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {leadershipTitle}
        </h2>

        <p className="mt-4 leading-7 text-muted-foreground">
          {leadershipDescription}
        </p>
      </div>

      <div className="flex justify-center">
        {leaders.map((leader) => (
          <div
            key={leader.id}
            className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
          >
            <div className="relative mx-auto mb-4 size-28 overflow-hidden rounded-full border-4 border-primary/10 bg-muted">
              <Image
                src={getImageUrl(leader.image)}
                alt={leader.name}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>

            <p className="text-lg font-semibold text-foreground">
              {leader.name}
            </p>

            <p className="mt-1 text-sm font-medium text-primary">
              {leader.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LeaderShipSection
