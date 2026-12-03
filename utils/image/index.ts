const FALLBACK_IMAGE = "/images/placeholder.png"

export const getImageUrl = (src?: string | null): string => {
  if (!src || !src.trim()) {
    return FALLBACK_IMAGE
  }

  const image = src.trim()

  // Absolute URL
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image
  }

  // Already a root-relative path
  if (image.startsWith("/")) {
    return image
  }

  // Relative filename or path
  return `/${image}`
}
