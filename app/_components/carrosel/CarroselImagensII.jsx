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
      src: "https://i.ibb.co/V0r6zHWL/1-4a10b6a8.jpg",
      
      alt: "Imagem 1",
    },
    {
      src: "https://i.ibb.co/Kzy5cV59/162-IMG-7501.jpg",
      
      alt: "Imagem 2",
    },
    {
      src: "https://i.ibb.co/mFhXQxjM/IBL-03810.jpg",
      alt: "Imagem 4",
    },
    {
      src: "https://i.ibb.co/zTwWjLbb/img-se-liga-recort.png",
      alt: "Imagem 5",
    },
    {
      src: "https://i.ibb.co/nsDQwpnm/373-IMG-6844.jpg",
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
