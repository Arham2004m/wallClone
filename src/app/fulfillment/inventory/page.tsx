"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { KpiCard } from "@/components/ui/KpiStrip";
import { Tabs } from "@/components/ui/Tabs";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { StatusPill } from "@/components/ui/StatusPill";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { Tooltip } from "@/components/ui/Tooltip";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";
import { WfsInventoryRow } from "@/data/fulfillment";
import { getWfsInventory } from "@/lib/api";

export default function FulfillmentInventoryPage() {
  const { showToast } = useToast();
  const [rows, setRows] = useState<WfsInventoryRow[] | null>(null);
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [showTip, setShowTip] = useState(true);
  const [activeFilter, setActiveFilter] = useState(true);

  useEffect(() => {
    getWfsInventory().then(setRows);
  }, []);

  const filtered = useMemo(() => {
    if (!rows) return [];
    let list = rows;
    if (tab === "surplus" || tab === "unpublished") list = [];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (r) => r.sku.toLowerCase().includes(q) || r.itemName.toLowerCase().includes(q)
      );
    }
    return list;
  }, [rows, tab, search]);

  const columns: ColumnDef<WfsInventoryRow>[] = [
    {
      key: "itemName",
      header: "Item name",
      render: (r) => (
        <div className="flex items-center gap-3 min-w-[230px] max-w-[300px]">
          <ProductThumb index={r.thumbIndex} />
          <span className="line-clamp-2 text-text-900">{r.itemName}</span>
        </div>
      ),
    },
    { key: "sku", header: "SKU", render: (r) => <span>{r.sku}</span> },
    {
      key: "stockStatus",
      header: "Stock status",
      render: (r) => <StatusPill variant="outOfStock" label={r.stockStatus} />,
    },
    {
      key: "dailySales",
      header: "Daily sales",
      sortable: true,
      render: (r) => <span>${r.dailySales.toFixed(2)}</span>,
    },
    { key: "dailyUnits", header: "Daily units", render: (r) => <span>{r.dailyUnits}</span> },
    { key: "available", header: "Available", render: (r) => <span>{r.available}</span> },
    { key: "inbound", header: "Inbound", render: (r) => <span>{r.inbound}</span> },
    { key: "daysOfSupply", header: "Days of supply", render: (r) => <span>{r.daysOfSupply}</span> },
  ];

  return (
    <AppShell>
      <PageHeader
        title={`${brand.fulfillmentShort} Inventory`}
        actions={
          <Dropdown
            trigger={
              <Button variant="primary" size="md" hasDropdown>
                Manage inventory
              </Button>
            }
            options={[
              { label: "Send inventory", onClick: () => showToast("Opening shipping plan creator") },
              { label: "Create removal order", onClick: () => showToast("Opening removal order") },
            ]}
          />
        }
      />

      <div className="grid grid-cols-4 gap-4 mb-5">
        <KpiCard
          label="In-stock sales"
          value="0%"
          info="Percentage of sales while in stock"
          helper="No change compared to last 30 days' average"
        />
        <KpiCard
          label="Sell-through rate"
          value="0.00"
          info="Units sold divided by average inventory"
          helper="No change compared to 30 days ago"
        />
        <KpiCard
          label="Aged units"
          value="0%"
          info="Units stored over 365 days"
          helper="No change compared to 30 days ago"
        />
        <KpiCard
          label="Unpublished units"
          value="0%"
          info="Inventory units in unpublished status"
          helper="No change compared to 30 days ago"
        />
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4 relative">
        <Tabs
          items={[
            { id: "all", label: "All items", count: 21 },
            { id: "out", label: "Out of stock and at risk", count: 21 },
            { id: "surplus", label: "Surplus and aged", count: 0 },
            { id: "unpublished", label: "Unpublished items", count: 0 },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        <div className="relative">
          {showTip && (
            <div className="absolute right-24 -top-24 z-30">
              <Tooltip open={showTip} onClose={() => setShowTip(false)}>
                Configure which columns to display in your inventory table
              </Tooltip>
            </div>
          )}
          <TableToolbar
            searchFields={[
              { value: "sku", label: "SKU" },
              { value: "name", label: "Item name" },
            ]}
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Enter a complete SKU"
            onFiltersClick={() => showToast("Filters opened")}
            columnsLabel="Configure"
            columnsCount={9}
            onColumnsClick={() => setShowTip((s) => !s)}
            onDownloadClick={() => showToast("Downloading inventory CSV...")}
            activeChips={
              activeFilter ? [{ id: "active", label: "Active" }] : []
            }
            onRemoveChip={() => setActiveFilter(false)}
          />
        </div>

        <div className="text-[12px] text-text-500">
          {filtered.length} results
        </div>

        {rows === null ? (
          <TableSkeleton />
        ) : (
          <DataTable
            columns={columns}
            data={filtered}
            rowKey={(r) => r.sku}
            selectable
            selectedKeys={selected}
            onSelectionChange={setSelected}
            sortKey="dailySales"
            sortDir="desc"
            onSortChange={() => {}}
          />
        )}
      </div>
    </AppShell>
  );
}
