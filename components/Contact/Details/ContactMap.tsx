import { CorporateOfficeSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: CorporateOfficeSection
}

const ContactMap = async ({ data }: Props) => {
  const buttonText = await getLocalizedText(data.mapButtonText)

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border">
        <iframe
          title="Corporate Office Location"
          src={data.mapEmbedUrl}
          width="100%"
          height="280"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full"
        />
      </div>

      <a
        href={data.mapLocationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-primary hover:underline"
      >
        {buttonText}
      </a>
    </div>
  )
}

export default ContactMap