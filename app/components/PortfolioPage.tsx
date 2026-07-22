"use client";

import { useRef, useState } from "react";
import type { PortfolioCategory, PortfolioProject } from "../portfolio-data";
import { ContactSection } from "./ContactSection";
import { MediaDialog } from "./MediaDialog";
import { MotionController } from "./MotionController";
import { PortfolioHero } from "./PortfolioHero";
import { PortfolioNav } from "./PortfolioNav";
import { ProfileSection } from "./ProfileSection";
import { SelectedWorks } from "./SelectedWorks";
import { WorkArchive } from "./WorkArchive";

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | "all">("all");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const openProject = (project: PortfolioProject, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setActiveProject(project);
  };

  const closeProject = () => {
    const trigger = lastTriggerRef.current;
    lastTriggerRef.current = null;
    setActiveProject(null);
    trigger?.focus();
  };

  return (
    <main className="portfolio-root">
      <MotionController />
      <PortfolioNav />
      <PortfolioHero />
      <SelectedWorks onOpen={openProject} />
      <WorkArchive
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onOpen={openProject}
      />
      <ProfileSection />
      <ContactSection />
      {activeProject ? (
        <MediaDialog project={activeProject} onClose={closeProject} />
      ) : null}
    </main>
  );
}
