"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { CatalogItem } from "@/data/catalog";
import { getCatalogItems } from "@/lib/api";

export default function SearchInsightsPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<CatalogItem[] | null>(null);
  const [search, setSearch] = useState("");
  const [favOnly, setFavOnly] = useState(false);

  useEffect(() => {
    getCatalogItems().then(setItems);
  }, []);

  const filtered = useMemo(() => {
    if (!items) return [];
    let list = items;
    if (favOnly) list = list.filter((i) => i.favorite);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((i) => i.name.toLowerCase().includes(q));
    }
    return list;
  }, [items, favOnly, search]);

  const columns: ColumnDef<CatalogItem>[] = [
    {
      key: "image",
      header: "Image",
      render: (r) => <ProductThumb index={r.thumbIndex} size={36} />,
    },
    {
      key: "name",
      header: "Item name",
      render: (r) => (
        <Link
          href={`/catalog/items/${r.sku}`}
          className="text-text-900 underline hover:text-blue-600 line-clamp-1 max-w-[260px]"
        >
          {r.name}
        </Link>
      ),
    },
    {
      key: "productType",
      header: "Product Type",
      render: (r) => <span>{r.productType}</span>,
    },
    {
      key: "impressionsRank",
      header: "Impressions Rank",
      render: (r) => <span>{r.impressionsRank}</span>,
    },
    {
      key: "clicksRank",
      header: "Clicks Rank",
      render: (r) => <span>{r.clicksRank}</span>,
    },
    {
      key: "addedToCartRank",
      header: "Added to Cart Rank",
      render: (r) => <span>{r.addedToCartRank}</span>,
    },
    {
      key: "salesRank",
      header: "Sales Rank",
      render: (r) => <span>{r.salesRank}</span>,
    },
  ];

  return (
    <AppShell>
      <PageHeader
        title="Search Insights"
        rightTopNote="Last updated Dec 24, 2025 (Refreshes every 7 days)"
        subtitle={
          <div className="space-y-1">
            <p>
              Learn how your items perform on search, how they&apos;re selling
              compared to competing items, and get recommendations on how to
              improve your listings.
            </p>
            <div className="flex items-center gap-4 text-[13px]">
              <button
                type="button"
                onClick={() => showToast("Search insights FAQ")}
                className="text-text-700 underline cursor-pointer"
              >
                Can&apos;t find an item ?
              </button>
              <button
                type="button"
                onClick={() => showToast("Search insights guide")}
                className="text-text-700 underline cursor-pointer"
              >
                How do I use Search Insights?
              </button>
            </div>
          </div>
        }
      />

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[16px] font-bold text-text-900">
          Catalog Performance
        </h2>
        <Button
          variant="primary"
          size="md"
          onClick={() => showToast("Downloading Search Insights report...")}
        >
          Download Report
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <TableToolbar
          searchFields={[
            { value: "name", label: "Item name" },
            { value: "sku", label: "SKU" },
          ]}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search item by Item Name"
          columnsCount={6}
          onColumnsClick={() => showToast("Columns configuration")}
          customerFavoritesActive={favOnly}
          onCustomerFavoritesToggle={() => setFavOnly((f) => !f)}
          onFiltersClick={() => showToast("Filters opened")}
        />

        {items === null ? (
          <TableSkeleton rows={6} />
        ) : (
          <DataTable
            columns={columns}
            data={filtered}
            rowKey={(r) => r.sku}
            highlightFirstRow
          />
        )}
      </div>
    </AppShell>
  );
}
