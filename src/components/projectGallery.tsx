"use client";

import { useState } from "react";
import { GalleryCard } from "@/components/galleryCard";
import type { ProjectCategory } from "@/data/projects";

export function ProjectGallery({
  categories,
}: {
  categories: ProjectCategory[];
}) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const activeCategory =
    categories.find((category) => category.id === activeId) ?? categories[0];

  if (!activeCategory) return null;

  return (
    <div className="flex flex-col w-full gap-10">
      <div
        role="tablist"
        aria-label="Project categories"
        className="flex flex-row flex-wrap justify-center gap-6 sm:gap-8 border-b border-[#171717]/15"
      >
        {categories.map((category) => {
          const isActive = category.id === activeCategory.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={`tab-${category.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${category.id}`}
              onClick={() => setActiveId(category.id)}
              className={`cursor-pointer pb-3 -mb-px text-lg sm:text-xl border-b-2 transition-colors ${
                isActive
                  ? "border-[#171717] text-[#171717] font-bold"
                  : "border-transparent text-[#171717]/60 font-medium hover:text-[#171717] hover:border-[#171717]/30"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeCategory.id}`}
        aria-labelledby={`tab-${activeCategory.id}`}
        className="flex flex-col w-full gap-12"
      >
        {activeCategory.projects.map((project) => (
          <GalleryCard
            key={`${activeCategory.id}-${project.title}`}
            {...project}
          />
        ))}
      </div>
    </div>
  );
}
