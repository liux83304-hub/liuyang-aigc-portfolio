"use client";

import { useState } from "react";
import type { PortfolioProject } from "../portfolio-data";
import { ContactSection } from "./ContactSection";
import { PortfolioHero } from "./PortfolioHero";
import { PortfolioNav } from "./PortfolioNav";
import { ProfileSection } from "./ProfileSection";
import { SelectedWorks } from "./SelectedWorks";
import { WorkArchive } from "./WorkArchive";

export function PortfolioPage() {
  const [previewProject, setPreviewProject] = useState<PortfolioProject | null>(null);

  const handleOpen = (project: PortfolioProject, trigger: HTMLButtonElement) => {
    setPreviewProject(project);
    void trigger;
  };

  return (
    <main>
      <PortfolioNav />
      <PortfolioHero />
      <SelectedWorks onOpen={handleOpen} />
      <WorkArchive onOpen={handleOpen} />
      <ProfileSection />
      <ContactSection />
      {previewProject ? (
        <div data-dialog-placeholder>正在打开：{previewProject.title}</div>
      ) : null}
    </main>
  );
}
