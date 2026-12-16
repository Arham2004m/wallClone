"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { EmptyState } from "@/components/ui/EmptyState";

export default function DeliveryAppointmentsPage() {
  const [tab, setTab] = useState("scheduled");

  return (
    <AppShell>
      <PageHeader title="Delivery Appointments" />
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
        <Tabs
          items={[
            { id: "scheduled", label: "Scheduled" },
            { id: "unscheduled", label: "Unscheduled" },
          ]}
          activeId={tab}
          onChange={setTab}
          className="mb-4"
        />
        <EmptyState
          illustration="box"
          title="No deliveries scheduled"
          description="Your upcoming fulfillment center delivery appointments will appear here."
        />
      </div>
    </AppShell>
  );
}
