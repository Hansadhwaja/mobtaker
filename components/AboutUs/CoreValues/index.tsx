
import { getLocalizedText } from "@/utils/language/localization"

import ValueCardList from "./ValueCardList"
import { ValuesSection } from "@/types"

interface Props {
  data: ValuesSection
}

const CoreValuesSection = async ({ data }: Props) => {
  const title = await getLocalizedText(data.title)

  return (
    <section className="page-container relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-linear-to-b from-primary/4 to-transparent" />

      <div className="max-container">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        </div>

        <ValueCardList values={data.items} />
      </div>
    </section>
  )
}

export default CoreValuesSection
