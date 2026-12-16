"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";

export default function AdjustmentsPage() {
  const [query, setQuery] = useState("");

  return (
    <AppShell>
      <PageHeader
        title="Adjustments"
        infoTooltip="Search for order adjustments by PO or customer order number"
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 space-y-6">
        <div className="flex items-center h-11 border border-text-400 rounded px-3.5 gap-2.5 bg-white">
          <Search className="w-4 h-4 text-text-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter PO or Customer Order Number"
            className="w-full h-full text-[14px] text-text-900 placeholder:text-text-500 focus:outline-none"
          />
        </div>

        <EmptyState
          illustration="envelope"
          title="Search for an adjustment"
          description="Enter a valid Purchase Order or Customer Order Number above to view adjustment details."
        />
      </div>
    </AppShell>
  );
}
