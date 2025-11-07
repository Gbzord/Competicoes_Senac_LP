"use client"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function CarroselImagens() {
  const [api, setApi] = useState()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  const imagens = [
    {
      src: "https://i.ibb.co/ZzMgRZkF/1.webp",
      alt: "Imagem 1",
    },
    {
      src: "https://i.ibb.co/VWL8FpZ3/2.webp",
      alt: "Imagem 2",
    },
    {
      src: "https://i.ibb.co/KcY24QXs/5.webp",
      alt: "Imagem 3",
    },
    {
      src: "https://i.ibb.co/rKjXpmFZ/4.webp",
      alt: "Imagem 4",
    },
    {
      src: "https://i.ibb.co/G35MbqhW/3.webp",
      alt: "Imagem 5",
    },
    {
      src: "https://i.ibb.co/fY675X6c/6.webp",
      alt: "Imagem 6",
    },
  ]

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  return (
    <div className="mx-auto max-w-xs">
      <Carousel setApi={setApi} opts={{ loop: true }} className="w-full max-w-xs">
        <CarouselContent>
          {imagens.map((image, index) => (
            <CarouselItem key={index}>
              <Card>
                <CardContent className="relative aspect-square p-0">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 384px"
                    style={{ objectFit: "cover" }}
                  />
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <div className="text-muted-foreground py-2 text-center text-sm">
        {current} de {count}
      </div>
    </div>
  )
}
