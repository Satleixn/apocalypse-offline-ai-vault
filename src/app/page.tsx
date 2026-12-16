import React from "react";
import { getAllModels } from "@/lib/vault";
import { HeroCard } from "@/components/hub/HeroCard";
import { ModelExplorer } from "@/components/hub/ModelExplorer";

export const dynamic = "force-static";

export default function HomePage() {
  const models = getAllModels();
  const readyCount = models.filter((m) => m.offlineReady === "ready").length;

  return (
    <div className="pb-8">
      <HeroCard totalModels={models.length} readyCount={readyCount} />
      <ModelExplorer models={models} />
    </div>
  );
}
