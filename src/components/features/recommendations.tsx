import React from "react";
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

export default function Recommendations() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {recommendedEvents.map((event, index) => {
        return (
          <div key={event.id} className="flex flex-col border-t lg:border-t-0 lg:[&:not(:first-child)]:border-l">
            <div className="p-6 flex-grow">
              <CardTitle className="text-lg">{event.name}</CardTitle>
              <CardDescription className="mt-2">{event.description}</CardDescription>
            
              <div className="mt-4 flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                <span>{event.date}</span>
              </div>
              <div className="mt-1 flex items-center text-sm text-muted-foreground">
                <Pin className="mr-2 h-4 w-4" />
                <span>{event.location}</span>
              </div>
            </div>
            <div className="p-6 pt-0">
              <Badge variant={
                event.category === 'Academic' ? 'default' :
                event.category === 'Social' ? 'secondary' :
                'outline'
              }>
                {event.category}
              </Badge>
            </div>
          </div>
        );
      })}
    </div>
  );
}