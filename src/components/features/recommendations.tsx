import React from "react";
import Image from "next/image";
import { Calendar, Pin } from "lucide-react";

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
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {recommendedEvents.map((event) => {
        const placeholder = PlaceHolderImages.find((p) => p.id === event.imageId);
        return (
          <Card key={event.id} className="flex flex-col overflow-hidden">
            <div className="relative h-48 w-full">
              {placeholder && (
                <Image
                  src={placeholder.imageUrl}
                  alt={placeholder.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={placeholder.imageHint}
                />
              )}
            </div>
            <CardHeader>
              <CardTitle>{event.name}</CardTitle>
              <CardDescription>{event.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                <span>{event.date}</span>
              </div>
              <div className="mt-1 flex items-center text-sm text-muted-foreground">
                <Pin className="mr-2 h-4 w-4" />
                <span>{event.location}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Badge variant={
                event.category === 'Academic' ? 'default' :
                event.category === 'Social' ? 'secondary' :
                'outline'
              }>
                {event.category}
              </Badge>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
