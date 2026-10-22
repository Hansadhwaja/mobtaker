import React from "react"
import PageHeader from "@/components/common/Header/PageHeader"

const CompanyProfilePage = () => {
  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title="Company Profile"
        description="Learn more about our company, our vision, and our commitment to innovation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Company Profile" },
        ]}
        align="left"
      />

      {/* Company profile content goes here */}
    </section>
  )
}

export default CompanyProfilePage
