"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export interface ViewItem {
  id: string;
  title: string;
  summary: string;
  lightImage: string;
  darkImage: string;
}

const viewsData: ViewItem[] = [
  {
    id: "list-pane",
    title: "List Pane",
    summary: "Persistent command shortcut bar listing all active tasks, events, and sprint items for rapid access without context switching.",
    lightImage: "/mockups/project-tasks-events/tasks-sidebar-overview-light.png",
    darkImage: "/mockups/project-tasks-events/tasks-sidebar-overview-dark.png",
  },
  {
    id: "calendar-view",
    title: "Calendar View",
    summary: "Day, Week, and Month schedule grids with auto-slotting, event scheduling, and two-way Google Calendar synchronization.",
    lightImage: "/mockups/project-tasks-events/tasks-calendarview-light.png",
    darkImage: "/mockups/project-tasks-events/tasks-calendarview-dark.png",
  },
  {
    id: "list-view",
    title: "List View",
    summary: "Comprehensive task listing with instant temporal filters to slice tasks across Day, Week, Month, and Year perspectives.",
    lightImage: "/mockups/project-tasks-events/tasks-listview-light.png",
    darkImage: "/mockups/project-tasks-events/tasks-listview-dark.png",
  },
  {
    id: "kanban-view",
    title: "Kanban View",
    summary: "Visual drag-and-drop workflow status boards for tracking tasks across backlog, to-do, in-progress, and completed states.",
    lightImage: "/mockups/project-tasks-events/tasks-kanbanview-light.png",
    darkImage: "/mockups/project-tasks-events/tasks-kanbanview-dark.png",
  },
  {
    id: "track-view",
    title: "Track View",
    summary: "Real-time progress monitoring, change audit logs, in-progress state tracking, and active execution status oversight.",
    lightImage: "/mockups/project-tasks-events/tasks-trackview-light.png",
    darkImage: "/mockups/project-tasks-events/tasks-activity-dark.png",
  },
];

export function InteractiveViewShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Interactive Showcase Row: Left text tabs (5 cols), Right reduced mockup image (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: View Selection Cards */}
        <div className="lg:col-span-5 flex flex-col gap-2.5">
          {viewsData.map((view, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={view.id}
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-4 rounded-sm transition-colors duration-150 border ${
                  isActive
                    ? "border-border bg-card shadow-sm"
                    : "border-transparent hover:bg-card/60 text-muted-foreground"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ChevronRight
                    className={`size-4 transition-transform duration-150 shrink-0 ${
                      isActive
                        ? "text-foreground translate-x-0.5"
                        : "text-muted-foreground/50"
                    }`}
                  />
                  <span
                    className={`font-display text-[15px] tracking-tight ${
                      isActive
                        ? "text-foreground font-semibold"
                        : "text-muted-foreground font-medium"
                    }`}
                  >
                    {view.title}
                  </span>
                </div>

                {isActive && (
                  <p className="text-[13px] text-muted-foreground leading-relaxed mt-2 pl-6">
                    {view.summary}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column: Reduced Mockup Container with cross-fade */}
        <div className="lg:col-span-7 relative w-full surface-frame">
          <div className="w-full relative aspect-[16/10] overflow-hidden">
            {viewsData.map((view, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={view.id}
                  className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                    isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={view.lightImage}
                    alt={view.title}
                    fill
                    className="object-cover object-top dark:hidden rounded-sm"
                    priority={idx === 0}
                  />
                  <Image
                    src={view.darkImage}
                    alt={view.title}
                    fill
                    className="object-cover object-top hidden dark:block rounded-sm"
                    priority={idx === 0}
                  />
                </div>
              );
            })}
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background/80 via-background/20 to-transparent pointer-events-none z-20" />
          </div>
        </div>

      </div>
    </div>
  );
}
