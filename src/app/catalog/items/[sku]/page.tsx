"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { StatusPill } from "@/components/ui/StatusPill";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { Tabs } from "@/components/ui/Tabs";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { Button } from "@/components/ui/Button";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { CatalogItem } from "@/data/catalog";
import { getCatalogItemBySku } from "@/lib/api";

export default function CatalogItemDetailPage() {
  return (
    <Suspense fallback={null}>
      <CatalogItemDetailInner />
    </Suspense>
  );
}

function CatalogItemDetailInner() {
  const params = useParams<{ sku: string }>();
  const { showToast } = useToast();
  const [item, setItem] = useState<CatalogItem | null | undefined>(undefined);
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    if (params?.sku) {
      getCatalogItemBySku(params.sku).then(setItem);
    }
  }, [params?.sku]);

  if (item === undefined) {
    return (
      <AppShell>
        <TableSkeleton rows={4} />
      </AppShell>
    );
  }

  if (item === null) {
    return (
      <AppShell>
        <div className="bg-white rounded-lg p-8 shadow-card">
          <h1 className="text-[22px] font-bold">Item not found</h1>
          <Link href="/catalog" className="text-blue-500 underline mt-2 inline-block">
            Back to Catalog
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="text-[13px] text-text-500 mb-3">
        <Link href="/catalog" className="text-blue-500 hover:underline">
          Catalog
        </Link>{" "}
        › <span>{item.sku}</span>
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 mb-5 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <ProductThumb index={item.thumbIndex} favorite={item.favorite} size={56} />
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-[20px] font-bold text-text-900">{item.name}</h1>
              <StatusPill
                variant={item.status === "Published" ? "published" : "unpublished"}
                label={item.status}
              />
            </div>
            <div className="mt-1 text-[13px] text-text-500">
              SKU: {item.sku} · Item ID: {item.itemId} · GTIN: {item.gtin}
            </div>
          </div>
        </div>
        <Button variant="primary" onClick={() => showToast("Changes saved")}>
          Save changes
        </Button>
      </div>

      <Tabs
        items={[
          { id: "overview", label: "Overview" },
          { id: "content", label: "Content" },
          { id: "pricing", label: "Pricing" },
          { id: "inventory", label: "Inventory" },
          { id: "shipping", label: "Shipping" },
        ]}
        activeId={tab}
        onChange={setTab}
        className="mb-5"
      />

      <KpiStrip
        className="mb-5"
        cells={[
          { label: "Views (30d)", value: item.views30d.toLocaleString() },
          { label: "Conversion", value: `${item.conversionRate}%` },
          { label: "Price competitiveness", value: "93.86%" },
          { label: "Listing quality", value: `${item.listingQuality}%` },
        ]}
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 grid grid-cols-2 gap-6 text-[14px]">
        <div>
          <div className="text-[12px] text-text-500">Current Price</div>
          <div className="font-bold text-text-900 mt-0.5">${item.price.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[12px] text-text-500">Buy Box Price</div>
          <div className="font-bold text-text-900 mt-0.5">${item.buyBoxPrice.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[12px] text-text-500">Available Inventory</div>
          <div className="font-bold text-text-900 mt-0.5">{item.inventory} units</div>
        </div>
        <div>
          <div className="text-[12px] text-text-500">Product Type</div>
          <div className="font-bold text-text-900 mt-0.5">{item.productType}</div>
        </div>
      </div>
    </AppShell>
  );
}
