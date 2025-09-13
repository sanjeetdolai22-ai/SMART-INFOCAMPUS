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
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {recommendedEvents.map((event) => {
        return (
          <Card key={event.id} className="flex flex-col overflow-hidden">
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
