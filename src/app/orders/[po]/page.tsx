"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { OrderRecord } from "@/data/orders";
import { getOrderByPo } from "@/lib/api";

export default function OrderDetailPage() {
  return (
    <Suspense fallback={null}>
      <OrderDetailInner />
    </Suspense>
  );
}

function OrderDetailInner() {
  const params = useParams<{ po: string }>();
  const { showToast } = useToast();
  const [order, setOrder] = useState<OrderRecord | null | undefined>(undefined);

  useEffect(() => {
    if (params?.po) {
      getOrderByPo(params.po).then(setOrder);
    }
  }, [params?.po]);

  if (order === undefined) {
    return (
      <AppShell>
        <TableSkeleton rows={4} />
      </AppShell>
    );
  }

  if (order === null) {
    return (
      <AppShell>
        <div className="bg-white rounded-lg p-8 shadow-card">
          <h1 className="text-[22px] font-bold">Order not found</h1>
          <Link href="/orders" className="text-blue-500 underline mt-2 inline-block">
            Back to Orders
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="text-[13px] text-text-500 mb-3">
        <Link href="/orders" className="text-blue-500 hover:underline">
          Orders
        </Link>{" "}
        › <span>PO #{order.poNumber}</span>
      </div>

      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-bold text-text-900">
            PO #{order.poNumber}
          </h1>
          <StatusPill
            variant={
              order.status === "Unshipped"
                ? "new"
                : order.status === "Shipped"
                  ? "published"
                  : "outOfStock"
            }
            label={order.badgeText ?? order.status}
          />
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => showToast("Printing shipping label...")}>
            Print label
          </Button>
          <Button variant="outline" onClick={() => showToast("Order cancellation requested")}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => showToast("Order marked as shipped")}>
            Ship order
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 mb-5">
        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
          <h3 className="text-[14px] font-bold text-text-900 mb-2">
            Customer &amp; shipping address
          </h3>
          <div className="text-[13px] text-text-700 space-y-1">
            <div className="font-semibold text-text-900">{order.customer}</div>
            <div>{order.shippingAddress}</div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
          <h3 className="text-[14px] font-bold text-text-900 mb-2">
            Order summary
          </h3>
          <div className="text-[13px] text-text-700 space-y-1">
            <div className="flex justify-between">
              <span>Order #</span>
              <span className="font-medium">{order.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span>Order date</span>
              <span>{order.orderDate}</span>
            </div>
            <div className="flex justify-between font-bold text-text-900 pt-1 border-t border-border-200">
              <span>Order total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
          <h3 className="text-[14px] font-bold text-text-900 mb-2">
            Shipping method
          </h3>
          <div className="text-[13px] text-text-700 space-y-1">
            <div>Fulfillment: {order.fulfillment}</div>
            <div>Carrier: {order.carrier}</div>
            <div>Ship by: {order.shipBy}</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 mb-5">
        <h3 className="text-[16px] font-bold text-text-900 mb-3">Line items</h3>
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-2">Item</th>
              <th className="py-2">SKU</th>
              <th className="py-2">Qty</th>
              <th className="py-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-3 font-medium text-text-900">{order.itemName}</td>
              <td className="py-3">{order.itemSku}</td>
              <td className="py-3">{order.qty}</td>
              <td className="py-3 text-right font-semibold">${order.total.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
