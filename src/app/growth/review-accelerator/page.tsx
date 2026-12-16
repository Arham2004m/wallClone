"use client";

import React from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { Tabs } from "@/components/ui/Tabs";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";

export default function ReviewAcceleratorPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader
        title="Review Accelerator"
        actions={
          <Button variant="primary" size="lg" onClick={() => showToast("Enroll items modal opened")}>
            Enroll items
          </Button>
        }
      />

      <KpiStrip
        className="mb-5"
        cells={[
          { label: "Catalog items", value: "22" },
          { label: "Average reviews per item", value: "2493.083" },
          { label: "Items with <15 reviews", value: "1" },
        ]}
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
        <Tabs
          items={[{ id: "post", label: "Post-Purchase Reviews", count: 0 }]}
          activeId="post"
          onChange={() => {}}
          className="mb-4"
        />
        <EmptyState
          illustration="magnifier"
          title="No enrolled items yet"
          description="Enroll eligible items with fewer than 15 reviews to collect verified post-purchase customer reviews."
        />
      </div>
    </AppShell>
  );
}
