"use client";

import React, { useState } from "react";
import { CloudDownload, CloudUpload } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

export default function PendingReviewPage() {
  const { showToast } = useToast();
  const [mainTab, setMainTab] = useState("wfs");
  const [subTab, setSubTab] = useState("all");
  const [search, setSearch] = useState("");

  return (
    <AppShell>
      <PageHeader
        title="Pending review"
        subtitle="Here you'll find items you've attempted to publish but have been flagged for compliance-related issues."
      />

      <Tabs
        items={[
          { id: "wfs", label: `${brand.fulfillmentShort} Compliance` },
          { id: "safety", label: "Trust And Safety" },
          { id: "duplicates", label: "Potential duplicates" },
        ]}
        activeId={mainTab}
        onChange={setMainTab}
        className="mb-4"
      />

      <p className="text-[13px] leading-5 text-text-500 mb-5 max-w-4xl">
        These {brand.fulfillmentShort} items are on hold until they go through a
        compliance review. The review process usually takes up to 3 business days.
        If an item has an &quot;In Review&quot; status for more than 3 business days,
        please contact Partner Support.
      </p>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 space-y-5">
        <Tabs
          items={[
            { id: "all", label: "All", count: 0 },
            { id: "prohibited", label: "Prohibited", count: 0 },
            { id: "action", label: "Action Needed", count: 0 },
            { id: "review", label: "In Review", count: 0 },
          ]}
          activeId={subTab}
          onChange={setSubTab}
        />

        <TableToolbar
          searchFields={[
            { value: "gtin", label: "GTIN" },
            { value: "sku", label: "SKU" },
          ]}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Include the full 14 digit number, such as 00049000024685"
          extraRight={
            <>
              <Button
                variant="outline"
                size="md"
                onClick={() => showToast("Downloaded compliance template")}
                iconLeft={<CloudDownload className="w-4 h-4" />}
              >
                Download
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={() => showToast("Upload dialog opened")}
                iconLeft={<CloudUpload className="w-4 h-4" />}
              >
                Upload
              </Button>
            </>
          }
        />

        <EmptyState
          illustration="box"
          title="No items pending review"
          description="Items flagged for compliance or duplicate checks will appear here."
        />
      </div>
    </AppShell>
  );
}
