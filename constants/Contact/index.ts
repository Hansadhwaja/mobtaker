import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6"

export const enquiryTypeOptions = [
  { label: "General", value: "General", translationKey: "general" },
  {
    label: "Request Price",
    value: "Request Price",
    translationKey: "requestPrice",
  },
  {
    label: "Investment",
    value: "Investment",
    translationKey: "investment",
  },
  {
    label: "Partnership",
    value: "Partnership",
    translationKey: "partnership",
  },
  { label: "Careers", value: "Careers", translationKey: "careers" },
] as const

export const socialIcons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  twitter: FaXTwitter,
  youtube: FaYoutube,
} as const
