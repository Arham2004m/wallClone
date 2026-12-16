"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/shell/AppShell";
import { Banner } from "@/components/ui/Banner";
import { Tabs } from "@/components/ui/Tabs";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { StatusPill } from "@/components/ui/StatusPill";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { CatalogItem } from "@/data/catalog";
import { getCatalogItems } from "@/lib/api";

export default function CatalogPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [items, setItems] = useState<CatalogItem[] | null>(null);
  const [tab, setTab] = useState("all");
  const [field, setField] = useState("sku");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  useEffect(() => {
    getCatalogItems().then(setItems);
  }, []);

  const filtered = useMemo(() => {
    if (!items) return [];
    let list = items;
    if (tab === "unpublished") list = list.filter((i) => i.status === "Unpublished");
    if (tab === "errors") list = list.filter((i) => i.status === "Error");
    if (tab === "drafts") list = list.filter((i) => i.status === "Draft");
    if (tab === "published") list = list.filter((i) => i.status === "Published");

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((i) =>
        field === "sku"
          ? i.sku.toLowerCase().includes(q)
          : field === "gtin"
            ? i.gtin.toLowerCase().includes(q)
            : i.name.toLowerCase().includes(q)
      );
    }

    return [...list].sort((a, b) =>
      sortDir === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
  }, [items, tab, field, search, sortDir]);

  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const columns: ColumnDef<CatalogItem>[] = [
    {
      key: "name",
      header: "Item Name",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3 min-w-[260px] max-w-[380px]">
          <ProductThumb index={row.thumbIndex} favorite={row.favorite} />
          <Link
            href={`/catalog/items/${row.sku}`}
            className="text-[14px] text-text-900 hover:text-blue-600 hover:underline line-clamp-2"
          >
            {row.name}
          </Link>
        </div>
      ),
    },
    {
      key: "sku",
      header: "SKU",
      render: (row) => <span className="text-text-700">{row.sku}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <StatusPill
          variant={row.status === "Published" ? "published" : "unpublished"}
          label={row.status}
        />
      ),
    },
    {
      key: "price",
      header: "Price (USD)",
      render: (row) => <span>$ {row.price.toFixed(2)}</span>,
    },
    {
      key: "businessPrice",
      header: "Business price",
      render: (row) => (
        <button
          type="button"
          onClick={() => showToast(`Set business price for ${row.sku}`)}
          className="text-blue-500 hover:underline cursor-pointer text-[13px]"
        >
          {row.businessPrice ? `$ ${row.businessPrice.toFixed(2)}` : "Set price"}
        </button>
      ),
    },
  ];

  const publishedCount = items?.filter((i) => i.status === "Published").length ?? 21;
  const unpublishedCount = items?.filter((i) => i.status === "Unpublished").length ?? 1;

  return (
    <AppShell>
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex-1">
          <Banner
            variant="tip"
            dismissKey="catalog-price-tip"
            action={
              <Link href="/pricing" className="text-blue-500 underline text-[13px] font-semibold">
                Match prices
              </Link>
            }
          >
            Keep your price competitive for several items.
          </Banner>
        </div>
        <Dropdown
          trigger={
            <Button variant="primary" size="md" hasDropdown>
              Add items
            </Button>
          }
          options={[
            {
              label: "Single item",
              onClick: () => router.push("/catalog/items/new"),
            },
            {
              label: "Bulk upload",
              onClick: () => showToast("Bulk upload template downloaded"),
            },
            {
              label: "Match existing",
              onClick: () => showToast("Opened catalog match search"),
            },
          ]}
        />
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          items={[
            { id: "all", label: "All" },
            { id: "unpublished", label: "Unpublished", count: unpublishedCount },
            { id: "errors", label: "Errors", count: 0 },
            { id: "drafts", label: "Drafts", count: 0 },
            { id: "published", label: "Published", count: publishedCount },
          ]}
          activeId={tab}
          onChange={(id) => {
            setTab(id);
            setPage(1);
          }}
        />

        <TableToolbar
          searchFields={[
            { value: "sku", label: "SKU" },
            { value: "name", label: "Item Name" },
            { value: "gtin", label: "GTIN" },
          ]}
          selectedField={field}
          onFieldChange={setField}
          searchValue={search}
          onSearchChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          searchPlaceholder={`Search by ${field.toUpperCase()}`}
          onFiltersClick={() => showToast("Filters panel opened")}
          onSortClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
          columnsCount={8}
          onColumnsClick={() => showToast("Column configuration opened")}
          downloadLabel="Download view"
          onDownloadClick={() => showToast("Exporting catalog view...")}
        />

        {items === null ? (
          <TableSkeleton />
        ) : (
          <DataTable
            columns={columns}
            data={paged}
            rowKey={(r) => r.sku}
            selectable
            selectedKeys={selected}
            onSelectionChange={setSelected}
            bulkActions={
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    showToast(`Updated ${selected.length} items`);
                    setSelected([]);
                  }}
                >
                  Bulk update
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    showToast(`Retired ${selected.length} items`);
                    setSelected([]);
                  }}
                >
                  Retire
                </Button>
              </>
            }
            sortKey="name"
            sortDir={sortDir}
            onSortChange={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
            rowActions={(row) => [
              { label: "View", onClick: () => router.push(`/catalog/items/${row.sku}`) },
              { label: "Edit", onClick: () => router.push(`/catalog/items/${row.sku}`) },
              { label: "Duplicate", onClick: () => showToast(`Duplicated ${row.sku}`) },
              { label: "Retire", danger: true, onClick: () => showToast(`Retired ${row.sku}`) },
            ]}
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
