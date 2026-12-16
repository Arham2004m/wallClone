"use client";

import React, { useState } from "react";
import { ChevronDown, CloudDownload, Search } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";

export default function ReturnsPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState("received");
  const [search, setSearch] = useState("");

  return (
    <AppShell>
      <PageHeader
        title="Returns"
        actions={
          <>
            <Button variant="link" onClick={() => showToast("Return insights opened")}>
              View return insights
            </Button>
            <Button variant="outline" size="md" onClick={() => showToast("Downloading returns...")}>
              Download
            </Button>
          </>
        }
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-5">
        <Tabs
          scrollable
          items={[
            { id: "initiated", label: "Initiated", count: 0 },
            { id: "received", label: "Received", count: 0 },
            { id: "completed", label: "Completed", count: 106 },
            { id: "all", label: "All", count: "*" },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center h-10 bg-white border border-border-300 rounded-full px-4 gap-2 min-w-[420px]">
            <Search className="w-4 h-4 text-text-500" />
            <span className="text-[13px] text-text-500">Search by</span>
            <select className="text-[13px] font-semibold text-text-900 bg-transparent focus:outline-none cursor-pointer">
              <option>Purchase order #</option>
              <option>Customer order #</option>
              <option>SKU</option>
            </select>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search here..."
              className="flex-1 text-[13px] bg-transparent focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            {["Date", "Initiated channel", "Return reason"].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => showToast(`Filter: ${label}`)}
                className="h-9 px-3.5 border border-border-300 rounded-full inline-flex items-center gap-1.5 text-[13px] text-text-900 hover:bg-bg-hover cursor-pointer"
              >
                <span>{label}</span>
                <ChevronDown className="w-3.5 h-3.5 text-text-500" />
              </button>
            ))}
            <Button variant="outline" size="md" onClick={() => showToast("More filters")}>
              More filters
            </Button>
            <button
              type="button"
              disabled
              aria-label="Download returns"
              className="w-9 h-9 rounded-full border border-border-200 flex items-center justify-center text-text-400 cursor-not-allowed"
            >
              <CloudDownload className="w-4 h-4" />
            </button>
          </div>
        </div>

        <EmptyState
          illustration="dinosaur"
          circleBg="yellow"
          title="No returns in this status"
          description="Returns matching your selected tab and filters will appear here."
        />
      </div>
    </AppShell>
  );
}
