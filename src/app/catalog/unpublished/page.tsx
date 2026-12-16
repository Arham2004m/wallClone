"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Box, FileCheck2, Sun } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { StatusPill } from "@/components/ui/StatusPill";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";
import { ListingIssue } from "@/data/catalog";
import { getListingIssues } from "@/lib/api";

export default function UnpublishedItemsPage() {
  const { showToast } = useToast();
  const [issues, setIssues] = useState<ListingIssue[] | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    getListingIssues().then(setIssues);
  }, []);

  const columns: ColumnDef<ListingIssue>[] = [
    {
      key: "issue",
      header: "Issue",
      render: (row) => (
        <span className="font-medium text-text-900">{row.issue}</span>
      ),
    },
    {
      key: "type",
      header: "Type",
      render: (row) => <StatusPill variant="new" label={row.type} />,
    },
    {
      key: "unpublishedValue",
      header: "Unpublished value",
      sortable: true,
      render: (row) => <span>${row.unpublishedValue.toFixed(2)}</span>,
    },
    {
      key: "customerFavorites",
      header: "Customer Favorites",
      render: (row) => <span>{row.customerFavorites}</span>,
    },
    {
      key: "items",
      header: "Items",
      render: (row) => <span className="font-semibold">{row.items}</span>,
    },
    {
      key: "action",
      header: "Action",
      align: "right",
      render: (row) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => showToast(`Opened resolution flow for ${row.type}`)}
        >
          Fix items
        </Button>
      ),
    },
  ];

  return (
    <AppShell>
      <div className="space-y-5">
        <Banner
          variant="feedback"
          title={`Help us improve ${brand.productName}`}
          action={
            <>
              <Button variant="link" onClick={() => showToast("Dismissed")}>
                Not right now
              </Button>
              <Button variant="outline" size="sm" onClick={() => showToast("Feedback modal")}>
                Give feedback
              </Button>
            </>
          }
        >
          Answer 2 quick questions about Unpublished Items
        </Banner>

        <Banner variant="notice">
          {brand.marketplaceName} is restricting certain Health &amp; Wellness,
          Beauty, Personal Care, Food supplements, Baby Consumables, and ingestible
          Pet products, and affected items may be unpublished. You can request
          approval to sell through our enhanced vetting program for these product
          types{" "}
          <Link href="/catalog/pending-review" className="text-blue-500 underline">
            here
          </Link>
          .
        </Banner>

        <KpiStrip
          cells={[
            {
              label: "Unpublished Items",
              value: "26",
              info: "Total items currently unpublished",
              icon: <AlertTriangle className="w-4 h-4 text-yellow-700" />,
            },
            {
              label: "Unpublished Inventory",
              value: "0",
              info: "Units in unpublished items",
              icon: <Box className="w-4 h-4" />,
            },
            {
              label: "Unpublished Value",
              value: "$0",
              info: "Estimated value of unpublished inventory",
              icon: <Sun className="w-4 h-4 text-yellow-700" />,
            },
            {
              label: "Appealed items",
              value: "View your cases",
              info: "Open compliance appeal cases",
              icon: <FileCheck2 className="w-4 h-4" />,
            },
          ]}
        />

        <div className="flex items-center justify-end gap-3">
          <span className="text-[13px] text-text-700">
            View unpublished items by issue
          </span>
          <Button variant="outline" size="sm" onClick={() => showToast("Filters opened")}>
            Filters
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
          <h2 className="text-[20px] leading-7 font-bold text-text-900">
            Listing Issues
          </h2>
          <p className="mt-1 mb-4 text-[13px] text-text-500">
            The following issues have caused your items to be unpublished. Review
            and fix them to avoid losing profit.
          </p>

          {issues === null ? (
            <TableSkeleton rows={3} />
          ) : (
            <DataTable
              columns={columns}
              data={issues}
              rowKey={(r) => r.id}
              sortKey="unpublishedValue"
              sortDir={sortDir}
              onSortChange={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
            />
          )}
        </div>
      </div>
    </AppShell>
  );
}
