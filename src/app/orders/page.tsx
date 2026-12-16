"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { Tabs } from "@/components/ui/Tabs";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { StatusPill } from "@/components/ui/StatusPill";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { OrderRecord } from "@/data/orders";
import { getOrders } from "@/lib/api";

export default function OrdersPage() {
  const { showToast } = useToast();
  const [orders, setOrders] = useState<OrderRecord[] | null>(null);
  const [tab, setTab] = useState("unshipped");
  const [field, setField] = useState("order");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  useEffect(() => {
    getOrders().then(setOrders);
  }, []);

  const filtered = useMemo(() => {
    if (!orders) return [];
    let list = orders;
    if (tab === "unshipped") list = list.filter((o) => o.status === "Unshipped");
    if (tab === "shipped") list = list.filter((o) => o.status === "Shipped");
    if (tab === "canceled") list = list.filter((o) => o.status === "Canceled");

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((o) =>
        field === "po"
          ? o.poNumber.includes(q)
          : field === "customer"
            ? o.customer.toLowerCase().includes(q)
            : o.orderNumber.includes(q)
      );
    }
    return list;
  }, [orders, tab, field, search]);

  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const columns: ColumnDef<OrderRecord>[] = [
    {
      key: "poNumber",
      header: (
        <span className="inline-flex items-center gap-1">
          Purchase order# <Info className="w-3.5 h-3.5 text-text-400" />
        </span>
      ),
      render: (r) => (
        <Link
          href={`/orders/${r.poNumber}`}
          className="text-blue-500 underline hover:text-blue-600"
        >
          {r.poNumber}
        </Link>
      ),
    },
    {
      key: "shipBy",
      header: "Ship by",
      render: (r) => <span>{r.shipBy}</span>,
    },
    {
      key: "orderNumber",
      header: "Order#",
      render: (r) => <span>{r.orderNumber}</span>,
    },
    {
      key: "orderDate",
      header: "Order date",
      render: (r) => <span>{r.orderDate}</span>,
    },
    {
      key: "total",
      header: "Order total",
      render: (r) => <span>${r.total.toFixed(2)}</span>,
    },
    {
      key: "customer",
      header: "Customer",
      render: (r) => <span className="max-w-[120px] inline-block">{r.customer}</span>,
    },
    {
      key: "fulfillment",
      header: "Fulfillment",
      render: (r) => <span>{r.fulfillment}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (r) => (
        <StatusPill
          variant={
            r.badgeText === "New"
              ? "new"
              : r.status === "Shipped"
                ? "published"
                : "outOfStock"
          }
          label={r.badgeText ?? r.status}
        />
      ),
    },
  ];

  return (
    <AppShell>
      <PageHeader
        title="Orders"
        infoTooltip="Manage and fulfill your customer orders"
        actions={
          <>
            <Button variant="link" onClick={() => showToast("Opened downloaded files")}>
              Downloaded files
            </Button>
            <Dropdown
              trigger={
                <Button variant="outline" size="md" hasDropdown>
                  Download Orders files
                </Button>
              }
              options={[
                { label: "Download Unshipped Orders", onClick: () => showToast("Downloading Unshipped Orders CSV") },
                { label: "Download All Orders", onClick: () => showToast("Downloading All Orders CSV") },
              ]}
            />
            <Button
              variant="primary"
              size="md"
              onClick={() => showToast("Upload Orders file modal opened")}
            >
              Upload Orders file
            </Button>
          </>
        }
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          items={[
            { id: "unshipped", label: "Unshipped", count: 1 },
            { id: "shipped", label: "Shipped", count: 1006 },
            { id: "canceled", label: "Canceled", count: 61 },
            { id: "all", label: "All", count: 1068 },
          ]}
          activeId={tab}
          onChange={(id) => {
            setTab(id);
            setPage(1);
          }}
        />

        <TableToolbar
          searchFields={[
            { value: "order", label: "Order #" },
            { value: "po", label: "PO #" },
            { value: "customer", label: "Customer" },
          ]}
          selectedField={field}
          onFieldChange={setField}
          searchValue={search}
          onSearchChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          searchPlaceholder="ex. 200013123915272"
          onFiltersClick={() => showToast("Order filters opened")}
          columnsCount={12}
          onColumnsClick={() => showToast("Columns configuration opened")}
        />

        {orders === null ? (
          <TableSkeleton rows={4} />
        ) : (
          <DataTable
            columns={columns}
            data={paged}
            rowKey={(r) => r.poNumber}
            selectable
            selectedKeys={selected}
            onSelectionChange={setSelected}
            bulkActions={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  showToast(`Printed labels for ${selected.length} orders`);
                  setSelected([]);
                }}
              >
                Print packing slips
              </Button>
            }
            page={page}
            pageSize={pageSize}
            totalCount={filtered.length}
            onPageChange={setPage}
            onPageSizeChange={(s) => {
              setPageSize(s);
              setPage(1);
            }}
          />
        )}
      </div>
    </AppShell>
  );
}
