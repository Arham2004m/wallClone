"use client";

import React, { useEffect, useState } from "react";
import { Calendar, ChevronDown, Info, MapPin } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { StatusPill } from "@/components/ui/StatusPill";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { ShippingPlan } from "@/data/fulfillment";
import { getShippingPlans } from "@/lib/api";

export default function ShippingPlansPage() {
  const { showToast } = useToast();
  const [plans, setPlans] = useState<ShippingPlan[] | null>(null);
  const [tab, setTab] = useState("domestic");

  useEffect(() => {
    getShippingPlans().then(setPlans);
  }, []);

  return (
    <AppShell>
      <PageHeader
        title="Shipping Plans"
        actions={
          <Button variant="primary" size="lg" onClick={() => showToast("Create shipping plan wizard opened")}>
            Create plan
          </Button>
        }
      />

      <Tabs
        items={[
          { id: "domestic", label: "US domestic" },
          { id: "drafts", label: "US domestic drafts" },
        ]}
        activeId={tab}
        onChange={setTab}
        className="mb-4"
      />

      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 flex items-center h-10 bg-white border border-border-300 rounded overflow-hidden">
          <select className="h-full px-3 border-r border-border-200 text-[13px] font-medium bg-white">
            <option>Shipment ID</option>
            <option>Plan ID</option>
          </select>
          <input
            type="text"
            placeholder="Search"
            className="flex-1 h-full px-3 text-[13px] focus:outline-none"
          />
        </div>
        {["Last 90 days", "Status"].map((lbl) => (
          <button
            key={lbl}
            type="button"
            className="h-10 px-4 bg-white border border-border-300 rounded inline-flex items-center gap-2 text-[13px] text-text-900 cursor-pointer"
          >
            <span>{lbl}</span>
            <ChevronDown className="w-3.5 h-3.5 text-text-500" />
          </button>
        ))}
        <Button variant="outline" size="md" onClick={() => showToast("Downloaded shipping plans")}>
          Download
        </Button>
      </div>

      {plans === null ? (
        <TableSkeleton rows={3} />
      ) : (
        <div className="space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.planId}
              className="bg-white rounded-lg shadow-card border border-border-200/80 p-5"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-[16px] font-bold text-text-900">
                    Plan ID: {plan.planId}
                  </span>
                  <button
                    type="button"
                    onClick={() => showToast(`Viewing ${plan.planId}`)}
                    className="text-[13px] text-blue-500 underline cursor-pointer"
                  >
                    View plan
                  </button>
                </div>
                <StatusPill variant="inTransit" label={plan.status} />
              </div>

              <div className="flex items-center gap-5 text-[12px] text-text-500 mb-4">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Created: {plan.createdDate}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Ship from: {plan.shipFrom}
                </span>
              </div>

              <table className="w-full text-left text-[13px] border-t border-border-200">
                <thead className="border-b border-border-200 text-text-900 font-bold">
                  <tr>
                    <th className="py-2.5">Shipment ID</th>
                    <th className="py-2.5">Ship to</th>
                    <th className="py-2.5">Carrier</th>
                    <th className="py-2.5">
                      <span className="inline-flex items-center gap-1">
                        Estimated delivery <Info className="w-3.5 h-3.5 text-text-400" />
                      </span>
                    </th>
                    <th className="py-2.5">Shipped units</th>
                    <th className="py-2.5">Received units</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-200">
                  {plan.shipments.map((s) => (
                    <tr key={s.shipmentId}>
                      <td className="py-3 font-medium text-blue-500">{s.shipmentId}</td>
                      <td className="py-3">{s.shipTo}</td>
                      <td className="py-3">{s.carrier}</td>
                      <td className="py-3">{s.estimatedDelivery}</td>
                      <td className="py-3">{s.shippedUnits}</td>
                      <td className="py-3">{s.receivedUnits}</td>
                      <td className="py-3">
                        <StatusPill variant="inTransit" label={s.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
