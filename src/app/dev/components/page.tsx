"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { KpiStrip, KpiCard } from "@/components/ui/KpiStrip";
import { StatusPill } from "@/components/ui/StatusPill";
import { Banner } from "@/components/ui/Banner";
import { DonutGauge } from "@/components/ui/DonutGauge";
import { StarRating } from "@/components/ui/StarRating";
import { EmptyState } from "@/components/ui/EmptyState";
import { DateRangeButton } from "@/components/ui/DateRangeButton";
import { useToast } from "@/components/ui/Toast";
import { Box, Truck } from "lucide-react";

export default function ComponentsShowcasePage() {
  const [tab, setTab] = useState("all");
  const { showToast, showServerError } = useToast();

  return (
    <AppShell>
      <PageHeader
        title="UI Component Showcase"
        infoTooltip="Internal reference of shared components"
        subtitle="All shared primitives built from the Seller Center design tokens."
        actions={
          <>
            <Button variant="link" onClick={() => showToast("Copied")}>
              Show Toast
            </Button>
            <Button variant="outline" onClick={showServerError}>
              Simulate Error
            </Button>
            <Button variant="primary" hasDropdown>
              Primary Action
            </Button>
          </>
        }
      />

      <div className="space-y-6">
        <Tabs
          items={[
            { id: "all", label: "All", count: 22 },
            { id: "published", label: "Published", count: 21 },
            { id: "unpublished", label: "Unpublished", count: 1 },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        <div className="flex flex-wrap gap-2">
          <StatusPill variant="published" label="Published" />
          <StatusPill variant="unpublished" label="Unpublished" />
          <StatusPill variant="new" label="New" />
          <StatusPill variant="processed" label="Processed" />
          <StatusPill variant="outOfStock" label="Out of stock" />
          <StatusPill variant="inTransit" label="In transit" />
          <StatusPill variant="enrolled" label="Enrolled" />
          <StatusPill variant="success" label="Success" />
        </div>

        <KpiStrip
          cells={[
            { label: "Orders", value: "1", icon: <Box className="w-4 h-4" /> },
            {
              label: "Price competitiveness",
              value: "93.86%",
              delta: "83.28%",
              deltaDirection: "up",
              icon: <Truck className="w-4 h-4" />,
            },
          ]}
        />

        <div className="grid grid-cols-3 gap-4">
          <KpiCard label="In-stock sales" value="0%" helper="No change compared to last 30 days" />
          <div className="bg-white rounded-lg p-5 shadow-card flex items-center justify-center">
            <DonutGauge percent={46} />
          </div>
          <div className="bg-white rounded-lg p-5 shadow-card flex flex-col justify-center gap-3">
            <StarRating rating={4.8} count={412} showValue />
            <DateRangeButton />
          </div>
        </div>

        <Banner variant="tip" title="Tip Banner">
          Keep your prices competitive to win the Buy Box.
        </Banner>
        <Banner variant="warning">
          Warning banner with left amber accent.
        </Banner>
        <Banner variant="notice">
          Notice banner with thick dark left border.
        </Banner>

        <div className="bg-white rounded-lg shadow-card">
          <EmptyState
            illustration="box"
            title="Empty state example"
            description="Reusable empty state with circular illustration."
            cta={<Button variant="primary">Primary CTA</Button>}
          />
        </div>
      </div>
    </AppShell>
  );
}
