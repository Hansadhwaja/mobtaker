
"use client"

import Image from "next/image"
import React, { useEffect, useState } from "react"
import { useLocale } from "next-intl"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

interface ImageCarouselProps {
  images: string[]
  alt?: string
}

const ImageCarousel = ({
  images,
  alt = "Product image",
}: ImageCarouselProps) => {
  const locale = useLocale()
  const dir = locale === "ar" ? "rtl" : "ltr"

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [mainApi, setMainApi] = useState<CarouselApi>()
  const [thumbApi, setThumbApi] = useState<CarouselApi>()

  useEffect(() => {
    if (!mainApi) return

    const onSelect = () => {
      const index = mainApi.selectedScrollSnap()
      setSelectedIndex(index)
      thumbApi?.scrollTo(index)
    }

    mainApi.on("select", onSelect)
    onSelect()

    return () => {
      mainApi.off("select", onSelect)
    }
  }, [mainApi, thumbApi])

  if (!images?.length) return null

  return (
    <div className="flex w-full gap-4">
      {/* Vertical Thumbnail Carousel */}
      {images.length > 1 && (
        <Carousel
          dir={dir}
          orientation="vertical"
          setApi={setThumbApi}
          opts={{
            direction: dir,
            align: "start",
            containScroll: "keepSnaps",
          }}
          className="w-24 shrink-0"
        >
          <CarouselContent className="-mt-3">
            {images.map((image, index) => (
              <CarouselItem
                key={`${image}-${index}`}
                className="basis-1/3 pt-3"
              >
                <button
                  type="button"
                  onClick={() => mainApi?.scrollTo(index)}
                  aria-label={`View image ${index + 1}`}
                  aria-current={selectedIndex === index}
                  className={`relative aspect-square w-full overflow-hidden rounded-lg border-2 bg-muted transition-colors ${
                    selectedIndex === index
                      ? "border-primary"
                      : "border-transparent hover:border-muted-foreground/40"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${alt} thumbnail ${index + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover p-1"
                  />
                </button>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="top-0 left-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rotate-90 rtl:-rotate-90" />

          <CarouselNext className="top-auto bottom-0 left-1/2 size-7 -translate-x-1/2 translate-y-1/2 rotate-90 rtl:-rotate-90" />
        </Carousel>
      )}

      {/* Main Image Carousel */}
      <Carousel
        dir={dir}
        setApi={setMainApi}
        opts={{
          direction: dir,
          loop: images.length > 1,
        }}
        className="min-w-0 flex-1"
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={`${image}-${index}`}>
              <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                <Image
                  src={image}
                  alt={`${alt} ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 85vw, 45vw"
                  className="object-cover"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {images.length > 1 && (
          <>
            <CarouselPrevious className="left-3 rtl:left-auto rtl:right-3" />
            <CarouselNext className="right-3 rtl:right-auto rtl:left-3" />
          </>
        )}
      </Carousel>
    </div>
  )
}

export default ImageCarousel
