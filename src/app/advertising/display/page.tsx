"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

export default function DisplayBrandShopPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState("display");

  return (
    <AppShell>
      <PageHeader
        title="Display and Brand Shop"
        actions={
          <Button variant="primary" size="lg" onClick={() => showToast("Create display campaign")}>
            Create campaign
          </Button>
        }
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 space-y-5">
        <Tabs
          items={[
            { id: "display", label: "Display campaigns" },
            { id: "brandshop", label: "Brand Shop" },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        {tab === "display" ? (
          <div className="py-8 text-center">
            <h3 className="text-[18px] font-bold text-text-900">
              No active display campaigns
            </h3>
            <p className="text-[13px] text-text-500 mt-1 mb-4">
              Launch onsite display banners to drive brand awareness.
            </p>
            <Button variant="outline" onClick={() => showToast("Display builder opened")}>
              Launch display campaign
            </Button>
          </div>
        ) : (
          <div className="border border-border-200 rounded-lg p-6 bg-bg-page flex items-center justify-between">
            <div>
              <div className="text-[12px] font-bold text-blue-600 uppercase">
                Storefront Builder
              </div>
              <h3 className="text-[20px] font-bold text-text-900 mt-1">
                Habiyan Brand Shop on {brand.marketplaceName}
              </h3>
              <p className="text-[13px] text-text-500 mt-1">
                Customize hero banners, featured collections, and rich brand storytelling.
              </p>
            </div>
            <Button variant="primary" onClick={() => showToast("Opened Brand Shop editor")}>
              Edit Brand Shop
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
