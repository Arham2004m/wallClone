"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { Tabs } from "@/components/ui/Tabs";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { CatalogItem } from "@/data/catalog";
import { getCatalogItems } from "@/lib/api";

export default function PricingInsightsPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<CatalogItem[] | null>(null);
  const [mainTab, setMainTab] = useState("insights");
  const [subTab, setSubTab] = useState("all");
  const [search, setSearch] = useState("");
  const [favOnly, setFavOnly] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    getCatalogItems().then(setItems);
  }, []);

  const filtered = useMemo(() => {
    if (!items) return [];
    let list = items.filter((i) => i.status === "Published");
    if (subTab === "external") list = list.filter((i) => i.losingExternal);
    if (subTab === "buybox") list = list.filter((i) => i.losingBuyBox);
    if (subTab === "repricer") list = [];
    if (subTab === "incentives") list = [];
    if (subTab === "violations") list = items.filter((i) => i.pricingViolation);

    if (favOnly) list = list.filter((i) => i.favorite);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (i) => i.sku.toLowerCase().includes(q) || i.name.toLowerCase().includes(q)
      );
    }
    return list;
  }, [items, subTab, favOnly, search]);

  const columns: ColumnDef<CatalogItem>[] = [
    {
      key: "name",
      header: "Item name",
      sortable: true,
      render: (r) => (
        <div className="flex items-center gap-3 min-w-[240px] max-w-[320px]">
          <ProductThumb index={r.thumbIndex} favorite={r.favorite} />
          <span className="line-clamp-2 text-text-900">{r.name}</span>
        </div>
      ),
    },
    {
      key: "inventory",
      header: "Inventory",
      sortable: true,
      render: (r) => <span>{r.inventory}</span>,
    },
    {
      key: "traffic",
      header: "Traffic",
      sortable: true,
      render: (r) => (
        <span className="font-medium text-text-900">{r.traffic}</span>
      ),
    },
    {
      key: "price",
      header: "Current price",
      render: (r) => <span>${r.price.toFixed(2)}</span>,
    },
    {
      key: "competitorPrice",
      header: "Competitor price",
      render: (r) => <span>${r.competitorPrice.toFixed(2)}</span>,
    },
    {
      key: "buyBoxPrice",
      header: "Buy Box price",
      render: (r) => <span>${r.buyBoxPrice.toFixed(2)}</span>,
    },
    {
      key: "suggestedPrice",
      header: "Suggested price",
      render: (r) => (
        <span className="text-green-600 font-semibold">
          ${r.suggestedPrice.toFixed(2)}
        </span>
      ),
    },
    {
      key: "action",
      header: "Action",
      align: "right",
      render: (r) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => showToast(`Matched suggested price for ${r.sku}`)}
        >
          Edit price
        </Button>
      ),
    },
  ];

  return (
    <AppShell>
      <PageHeader
        title="Pricing insights"
        subtitle="Grow your business by applying powerful insights to your item's price."
        actions={
          <>
            <Button
              variant="outline"
              size="md"
              onClick={() => showToast("Downloading pricing report...")}
            >
              Reports
            </Button>
            <Dropdown
              trigger={
                <Button variant="primary" size="md" hasDropdown>
                  Bulk update
                </Button>
              }
              options={[
                { label: "Match Buy Box prices", onClick: () => showToast("Matched Buy Box prices") },
                { label: "Download pricing template", onClick: () => showToast("Template downloaded") },
              ]}
            />
          </>
        }
      />

      <Tabs
        items={[
          { id: "insights", label: "Item Insights" },
          { id: "historical", label: "Historical Price Performance" },
        ]}
        activeId={mainTab}
        onChange={setMainTab}
        className="mb-5"
      />

      <KpiStrip
        className="mb-5"
        cells={[
          {
            label: "Price competitiveness",
            value: "93.86%",
            delta: "83.28%",
            deltaDirection: "up",
            info: "Percentage of catalog priced competitively",
          },
          {
            label: "Buy Box win rate",
            value: "2.63%",
            delta: "1.6%",
            deltaDirection: "up",
            info: "Share of page views winning the Buy Box",
          },
          {
            label: "Repricer opportunities",
            value: "0",
            info: "Items eligible for automated repricing",
          },
          {
            label: "Incentives eligible",
            value: "0",
            info: "Items eligible for fee incentives",
          },
          {
            label: "Pricing rules violations",
            value: "1",
            info: "Items violating marketplace pricing rules",
          },
        ]}
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          scrollable
          items={[
            { id: "all", label: "All", count: 21 },
            { id: "external", label: "Losing to External Competition", count: 6 },
            { id: "buybox", label: "Losing Buy Box", count: 20 },
            { id: "repricer", label: "Repricer opportunities", count: 0 },
            { id: "incentives", label: "Incentives eligible", count: 0 },
            { id: "violations", label: "Pricing rules violations", count: 1 },
          ]}
          activeId={subTab}
          onChange={setSubTab}
        />

        <TableToolbar
          searchFields={[
            { value: "sku", label: "SKU" },
            { value: "name", label: "Item name" },
          ]}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search"
          customerFavoritesActive={favOnly}
          onCustomerFavoritesToggle={() => setFavOnly((f) => !f)}
        />

        {items === null ? (
          <TableSkeleton />
        ) : (
          <DataTable
            columns={columns}
            data={filtered}
            rowKey={(r) => r.sku}
            selectable
            selectedKeys={selected}
            onSelectionChange={setSelected}
            sortKey="name"
            onSortChange={() => {}}
          />
        )}
      </div>
    </AppShell>
  );
}
