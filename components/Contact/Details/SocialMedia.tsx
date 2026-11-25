import { CorporateOfficeSection } from "@/types"
import { socialIcons } from "@/constants/Contact"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: CorporateOfficeSection
}

const SocialMedia = async ({ data }: Props) => {
  const label = await getLocalizedText(data.socialMediaLabel)

  const socialLinks = (
    Object.entries(data.socialMedia) as [
      keyof typeof socialIcons,
      string,
    ][]
  )
    .filter(([, url]) => url?.trim())
    .map(([platform, url]) => ({
      platform,
      url,
      Icon: socialIcons[platform],
    }))

  if (socialLinks.length === 0) return null

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">{label}</h3>

      <div className="flex flex-wrap gap-3">
        {socialLinks.map(({ platform, url, Icon }) => (
          <a
            key={platform}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={platform}
            className="flex size-10 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary"
          >
            <Icon className="size-5" />
          </a>
        ))}
      </div>
    </div>
  )
}

export default SocialMedia