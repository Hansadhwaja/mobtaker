import { Download, FileText } from "lucide-react"

import type { CompanyProfileDownloadBox as CompanyProfileDownloadBoxType } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: CompanyProfileDownloadBoxType
}

const CompanyProfileDownloadBox = async ({ data }: Props) => {
  const [title, description, buttonText] = await Promise.all([
    getLocalizedText(data.title),
    getLocalizedText(data.description),
    getLocalizedText(data.buttonText),
  ])

  return (
    <section className="page-container">
      <div className="group rounded-2xl border-2 border-border p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-lg sm:p-6">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-start">
          <div className="flex flex-col items-center gap-6 sm:flex-row lg:items-start">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary/15 group-hover:shadow-md group-hover:shadow-primary/10">
              <FileText className="size-8 transition-transform duration-300 group-hover:-rotate-3" />
            </div>

            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary sm:text-3xl">
                {title}
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {description}
              </p>
            </div>
          </div>

          <a
            href={data.pdfUrl}
            download={data.pdfName}
            target="_blank"
            rel="noopener noreferrer"
            className="group/button inline-flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 px-5 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-md hover:shadow-primary/20 active:translate-y-0"
          >
            <span>{buttonText}</span>

            <Download className="size-4 transition-transform duration-300 group-hover/button:translate-y-0.5 group-hover/button:scale-110" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default CompanyProfileDownloadBox
