"use client";

import { Button } from "@/shared/components/ui/button";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="flex justify-center align-center gap-4 flex-col h-lvh p-4">
      <p className="text-destructive text-2xl">An Unexpected Error Ocurred</p>
      <Button onClick={() => reset()}>Try Login Again</Button>
    </div>
  );
}
