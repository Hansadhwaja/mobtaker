import { Leader } from "@/types"
import { getImageUrl } from "@/utils/image"
import { getLocalizedText } from "@/utils/language/localization"
import Image from "next/image"

interface Props {
  leader: Leader
}

const LeaderCard = async ({ leader }: Props) => {
  const [name, role, points] = await Promise.all([
    getLocalizedText(leader.name),
    getLocalizedText(leader.role),
    Promise.all(
      leader.points.map(async (point) => ({
        id: point.id,
        text: await getLocalizedText({
          en: point.en,
          ar: point.ar,
        }),
      }))
    ),
  ])

  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
      <div className="relative mx-auto mb-4 size-28 overflow-hidden rounded-full border-4 border-primary/10 bg-muted">
        <Image
          src={getImageUrl(leader.image)}
          alt={name}
          fill
          sizes="112px"
          className="object-cover"
        />
      </div>

      <p className="text-lg font-semibold text-foreground">{name}</p>

      <p className="mt-1 text-sm font-medium text-primary">{role}</p>

      {points.length > 0 && (
        <ul className="mt-4 space-y-2 text-start text-sm text-muted-foreground">
          {points.map((point) => (
            <li key={point.id} className="flex items-start gap-2">
              <span className="mt-1 text-primary">•</span>
              <span>{point.text}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default LeaderCard
