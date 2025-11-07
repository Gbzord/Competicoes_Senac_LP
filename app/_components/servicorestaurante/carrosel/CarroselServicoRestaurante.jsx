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

export default function CarroselServicoRestaurante() {
  const [api, setApi] = useState()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  const imagens = [
    {
      src: "https://img.freepik.com/free-vector/realistic-coming-soon-background_52683-59077.jpg?t=st=1761242061~exp=1761245661~hmac=91c6d4997e6bdc302400ea3c4f49c9911a88f374ac1be3550a4759f3244e5c3b&w=1480",
      alt: "Imagem 1",
    },
    {
      src: "https://img.freepik.com/free-vector/realistic-coming-soon-background_52683-59077.jpg?t=st=1761242061~exp=1761245661~hmac=91c6d4997e6bdc302400ea3c4f49c9911a88f374ac1be3550a4759f3244e5c3b&w=1480",
      alt: "Imagem 2",
    },
    {
      src: "https://img.freepik.com/free-vector/realistic-coming-soon-background_52683-59077.jpg?t=st=1761242061~exp=1761245661~hmac=91c6d4997e6bdc302400ea3c4f49c9911a88f374ac1be3550a4759f3244e5c3b&w=1480",
      alt: "Imagem 3",
    },
    {
      src: "https://img.freepik.com/free-vector/realistic-coming-soon-background_52683-59077.jpg?t=st=1761242061~exp=1761245661~hmac=91c6d4997e6bdc302400ea3c4f49c9911a88f374ac1be3550a4759f3244e5c3b&w=1480",
      alt: "Imagem 4",
    },
    {
      src: "https://img.freepik.com/free-vector/realistic-coming-soon-background_52683-59077.jpg?t=st=1761242061~exp=1761245661~hmac=91c6d4997e6bdc302400ea3c4f49c9911a88f374ac1be3550a4759f3244e5c3b&w=1480",
      alt: "Imagem 5",
    },
    {
      src: "https://img.freepik.com/free-vector/realistic-coming-soon-background_52683-59077.jpg?t=st=1761242061~exp=1761245661~hmac=91c6d4997e6bdc302400ea3c4f49c9911a88f374ac1be3550a4759f3244e5c3b&w=1480",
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
