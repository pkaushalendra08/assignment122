import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export function HeroCarousel() {
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const carouselImages = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1600",
  ];

  return (
    <section className="bg-muted/10 w-full relative">
      <div className="w-full">
        <div className="relative">
          <Carousel 
            setApi={setApi} 
            className="w-full"
            plugins={[Autoplay({ delay: 3500, stopOnInteraction: true })]}
          >
            <CarouselContent className="-ml-0">
              {carouselImages.map((src, index) => (
                <CarouselItem key={index} className="pl-0">
                  <div className="w-full">
                    <Card className="border-0 rounded-none shadow-none">
                      <CardContent className="flex h-[400px] md:h-[500px] lg:h-[600px] items-center justify-center p-0 relative">
                        <img src={src} alt={`Slide ${index + 1}`} className="w-full h-full object-cover transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-black/20" />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden sm:block">
              <CarouselPrevious className="left-6 md:left-12 bg-background/80 hover:bg-background shadow-md border-0 h-12 w-12" />
              <CarouselNext className="right-6 md:right-12 bg-background/80 hover:bg-background shadow-md border-0 h-12 w-12" />
            </div>
          </Carousel>
          
          {/* Dots navigation */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                className={`h-2.5 rounded-full transition-all duration-300 shadow-sm ${
                  i + 1 === current ? "bg-white w-8" : "bg-white/50 w-2.5 hover:bg-white/80"
                }`}
                onClick={() => api?.scrollTo(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
