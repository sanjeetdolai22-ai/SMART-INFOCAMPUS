"use client";

import React, { useState } from "react";
import { Megaphone, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function Notifications() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 pt-0">
        <Alert className="relative bg-primary/10 border-primary/20">
          <Megaphone className="h-4 w-4 !text-primary" />
          <AlertTitle className="text-primary">Campus Alert</AlertTitle>
          <AlertDescription className="text-primary/80">
            The main library will be closed this weekend for scheduled maintenance. Online resources will remain available.
          </AlertDescription>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 text-primary/80 hover:text-primary"
            onClick={() => setIsVisible(false)}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Dismiss</span>
          </Button>
        </Alert>
    </div>
  );
}
