"use client";

import React from "react";
import { CloudDownload } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { DateRangeButton } from "@/components/ui/DateRangeButton";
import { useToast } from "@/components/ui/Toast";

export default function RemovalOrdersPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader
        title="Removal Orders"
        actions={
          <Button variant="primary" size="lg" onClick={() => showToast("Create removal order opened")}>
            Remove inventory
          </Button>
        }
      />

      <KpiStrip
        className="mb-5"
        cells={[
          { label: "In-stock sales", value: "$0.00" },
          { label: "In-stock sales rate", value: "0%" },
          { label: "Total potential sales", value: "$0.00" },
          { label: "Lost sales", value: "$0.00" },
          { label: "At-risk sales", value: "$0.00" },
        ]}
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
        <div className="flex items-center justify-between mb-4">
          <DateRangeButton />
          <Button
            variant="outline"
            size="md"
            iconLeft={<CloudDownload className="w-4 h-4" />}
            onClick={() => showToast("Downloading removal orders")}
          >
            Download
          </Button>
        </div>

        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-3 px-4">Removal order ID</th>
              <th className="py-3 px-4">Date created</th>
              <th className="py-3 px-4">Removal type</th>
              <th className="py-3 px-4">Units requested</th>
              <th className="py-3 px-4">Units removed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={5} className="py-12 text-center text-[14px] text-text-500">
                No records found
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
