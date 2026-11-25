import { MapPin } from "lucide-react"

import { CorporateOfficeSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: CorporateOfficeSection
}

const ContactLocations = async ({ data }: Props) => {
  const locations = await Promise.all(
    (data.locations ?? []).map(async (location) => ({
      ...location,
      label: await getLocalizedText(location.label),
      name: await getLocalizedText(location.name),
      addressLine1: await getLocalizedText(location.addressLine1),
      addressLine2: await getLocalizedText(location.addressLine2),
      cityCountry: await getLocalizedText(location.cityCountry),
      emailLabel: await getLocalizedText(location.emailLabel),
      phoneLabel: await getLocalizedText(location.phoneLabel),
    }))
  )

  if (locations.length === 0) {
    const [addressLabel, addressLine1, addressLine2, cityCountry] =
      await Promise.all([
        getLocalizedText(data.addressLabel),
        getLocalizedText(data.addressLine1),
        getLocalizedText(data.addressLine2),
        getLocalizedText(data.addressCityCountry),
      ])

    return (
      <div className="flex items-start gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <MapPin className="size-5" />
        </div>

        <div>
          <h3 className="font-semibold">{addressLabel}</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            {addressLine1}
            <br />
            {addressLine2}
            <br />
            {cityCountry}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {locations.map((location, index) => (
        <div key={location.id} className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="size-5" />
            </div>

            <div className="min-w-0 flex-1 space-y-3">
              <div>
                <h3 className="font-semibold">{location.label}</h3>
                <p className="text-sm font-medium">{location.name}</p>
              </div>

              <p className="text-sm leading-6 text-muted-foreground">
                {location.addressLine1}
                <br />
                {location.addressLine2}
                <br />
                {location.cityCountry}
              </p>

              <div className="space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {location.emailLabel}
                  </p>
                  <a
                    href={`mailto:${location.email}`}
                    dir="ltr"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {location.email}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    {location.phoneLabel}
                  </p>
                  <a
                    href={`tel:${location.phone.replace(/[^+\d]/g, "")}`}
                    dir="ltr"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {location.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {index !== locations.length - 1 && <div className="border-t" />}
        </div>
      ))}
    </div>
  )
}

export default ContactLocations