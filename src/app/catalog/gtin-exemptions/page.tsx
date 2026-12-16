"use client";

import React from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";

export default function GtinExemptionsPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader
        title="GTIN Exemptions"
        subtitle={
          <span>
            Request exemptions for private-label, handmade, or unbranded items.{" "}
            <button
              type="button"
              onClick={() => showToast("Opened GTIN exemption guide")}
              className="text-blue-500 underline cursor-pointer"
            >
              Set up an item with exemptions.
            </button>
          </span>
        }
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 py-8 mb-6">
        <EmptyState
          illustration="box"
          circleBg="yellow"
          title="Apply for GTIN exemptions"
          description="If your products do not have standard UPC, EAN, or ISBN barcodes, apply for a brand or category exemption."
          cta={
            <Button
              variant="primary"
              size="lg"
              onClick={() => showToast("GTIN exemption request form opened")}
            >
              Request exemption
            </Button>
          }
        />
      </div>

      {/* [design] Your requests table */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <h2 className="text-[18px] font-bold text-text-900 mb-4">
          Your requests
        </h2>
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-2.5">Request ID</th>
              <th className="py-2.5">Brand</th>
              <th className="py-2.5">Product Category</th>
              <th className="py-2.5">Submitted</th>
              <th className="py-2.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            <tr>
              <td className="py-3 font-medium">GTIN-2025-8812</td>
              <td className="py-3">Habiyan</td>
              <td className="py-3">Pantry &amp; Snacks</td>
              <td className="py-3">Dec 12, 2025</td>
              <td className="py-3">
                <StatusPill variant="published" label="Approved" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
