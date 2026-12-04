"use client";

import { startTour } from "@/components/app-tour";
import { Button } from "@/components/ui/button";

export function StartTourButton() {
  return (
    <Button onClick={startTour} size="md">
      ▶ Começar o tour guiado
    </Button>
  );
}
