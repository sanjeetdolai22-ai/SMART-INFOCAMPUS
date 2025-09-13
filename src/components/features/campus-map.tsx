"use client";

import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { campusMapPOIs } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CampusMap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Interactive Campus Map</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full overflow-hidden rounded-lg border">
          <Image
            src="https://picsum.photos/seed/campusmap/1200/800"
            alt="Campus Map"
            width={1200}
            height={800}
            className="h-auto w-full"
            data-ai-hint="map campus"
          />
          {campusMapPOIs.map((poi) => (
            <Popover key={poi.id}>
              <PopoverTrigger asChild>
                <button
                  className="absolute -translate-x-1/2 -translate-y-full transform"
                  style={{ top: `${poi.y}%`, left: `${poi.x}%` }}
                  aria-label={`Location: ${poi.name}`}
                >
                  <MapPin
                    className={cn(
                      "size-8 fill-primary stroke-primary-foreground stroke-2 drop-shadow-lg transition-transform hover:scale-110",
                      poi.category === "academic" && "text-blue-500 fill-blue-500",
                      poi.category === "library" && "text-green-500 fill-green-500",
                      poi.category === "admin" && "text-red-500 fill-red-500",
                      poi.category === "recreation" && "text-yellow-500 fill-yellow-500"
                    )}
                  />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-64">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none">{poi.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {poi.description}
                  </p>
                  {poi.hours && (
                    <p className="text-xs">
                      <span className="font-semibold">Hours:</span> {poi.hours}
                    </p>
                  )}
                </div>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
