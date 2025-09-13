import React from "react";
import Image from "next/image";
import { Calendar, Pin } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { recommendedEvents } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Recommendations() {
  const findImage = (imageId: string) => {
    return PlaceHolderImages.find((img) => img.id === imageId)?.imageUrl;
  };

  return (
    <div className="p-6">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {recommendedEvents.map((event, index) => (
            <CarouselItem key={event.id} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1 h-full">
                <Card className="flex flex-col h-full overflow-hidden">
                  <CardHeader className="p-0">
                     <div className="relative w-full aspect-[16/9] overflow-hidden">
                      <Image
                        src={findImage(event.imageId) || `https://picsum.photos/seed/${event.id}/400/225`}
                        alt={event.name}
                        fill
                        style={{ objectFit: 'cover' }}
                        data-ai-hint="event campus"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow p-6">
                    <CardTitle className="text-lg">{event.name}</CardTitle>
                    <CardDescription className="mt-2 text-sm">{event.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="flex-col items-start gap-4 p-6 pt-0">
                    <div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="mt-1 flex items-center text-sm text-muted-foreground">
                        <Pin className="mr-2 h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <Badge variant={
                      event.category === 'Academic' ? 'default' :
                      event.category === 'Social' ? 'secondary' :
                      'outline'
                    }>
                      {event.category}
                    </Badge>
                  </CardFooter>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
      </Carousel>
    </div>
  );
}