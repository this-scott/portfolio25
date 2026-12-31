"use client";

import { useState } from "react";
import { GalleryCard, ProjectIndexItem } from "@/components/galleryCard";
import type { ProjectCategory } from "@/data/projects";

export function ProjectGallery({
  categories,
}: {
  categories: ProjectCategory[];
}) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  if (categories.length === 0) return null;

  const activeCategory =
    categories.find((category) => category.id === activeId) ?? categories[0];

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
                  : "border-transparent text-[#171717] font-medium hover:border-[#171717]/30"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {categories.map((category) => {
        const isActive = category.id === activeCategory.id;
        const withMedia = category.projects.filter((project) => project.media);
        const textOnly = category.projects.filter((project) => !project.media);

        return (
          <div
            key={category.id}
            role="tabpanel"
            id={`panel-${category.id}`}
            aria-labelledby={`tab-${category.id}`}
            hidden={!isActive}
            className={isActive ? "flex flex-col w-full gap-12" : "hidden"}
          >
            {withMedia.length > 0 && (
              <div className="flex flex-col w-full gap-12">
                {withMedia.map((project) => (
                  <GalleryCard
                    key={`${category.id}-${project.title}`}
                    {...project}
                  />
                ))}
              </div>
            )}

            {textOnly.length > 0 && (
              <div className="flex flex-col w-full gap-5">
                {withMedia.length > 0 && (
                  <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-[#171717]">
                    Additional Projects
                  </h3>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  {textOnly.map((project) => (
                    <ProjectIndexItem
                      key={`${category.id}-${project.title}`}
                      title={project.title}
                      subtitle={project.subtitle}
                      text={project.text}
                      links={project.links}
                      className={
                        withMedia.length === 0
                          ? "first:border-t-0 first:pt-0 md:[&:nth-child(-n+2)]:border-t-0 md:[&:nth-child(-n+2)]:pt-0"
                          : ""
                      }
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
