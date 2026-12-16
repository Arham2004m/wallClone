"use client";

import React, { Suspense, useState } from "react";
import { TopBar } from "./TopBar";
import { Sidebar } from "./Sidebar";
import { RightEdgeWidgets } from "./RightEdgeWidgets";
import { ActiveSlidePanel, SlideOverPanels } from "./SlideOverPanels";

export function AppShell({
  children,
  noPadding = false,
}: {
  children: React.ReactNode;
  noPadding?: boolean;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [activePanel, setActivePanel] = useState<ActiveSlidePanel>(null);

  return (
    <div className="min-h-screen bg-bg-page text-text-900">
      <TopBar
        onOpenProfile={() =>
          setActivePanel((p) => (p === "profile" ? null : "profile"))
        }
        onOpenHelp={() =>
          setActivePanel((p) => (p === "help" ? null : "help"))
        }
      />

      <Suspense fallback={null}>
        <Sidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
        />
      </Suspense>

      <RightEdgeWidgets
        onOpenQuickLearn={() =>
          setActivePanel((p) => (p === "quickLearn" ? null : "quickLearn"))
        }
      />

      <SlideOverPanels
        activePanel={activePanel}
        onClose={() => setActivePanel(null)}
      />

      <main
        className={`pt-[54px] min-h-screen transition-all duration-150 ${
          collapsed ? "pl-16" : "pl-[236px]"
        }`}
      >
        {noPadding ? (
          children
        ) : (
          <div className="px-8 py-6 pr-12">{children}</div>
        )}
      </main>
    </div>
  );
}
