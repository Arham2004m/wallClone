"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, Info } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";
import { StatementSummary } from "@/data/payments";
import { getStatements } from "@/lib/api";

function fmt(n: number) {
  if (n < 0) return `- $${Math.abs(n).toFixed(2)}`;
  return `$ ${n.toFixed(2)}`;
}

export default function PaymentsStatementsPage() {
  const { showServerError } = useToast();
  const [statements, setStatements] = useState<StatementSummary[] | null>(null);
  const [selectedId, setSelectedId] = useState("stmt-dec25");

  useEffect(() => {
    getStatements().then(setStatements);
  }, []);

  const current = statements?.find((s) => s.id === selectedId) ?? statements?.[0];

  return (
    <AppShell>
      <PageHeader title="Statements" />

      <div className="grid grid-cols-12 gap-5 mb-5">
        {/* Statement selector card */}
        <div className="col-span-8 bg-white rounded-lg shadow-card border border-border-200/70 p-6 flex items-center justify-between gap-6">
          <div>
            <label className="block text-[12px] text-text-500 mb-1">
              Statement period
            </label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="text-[15px] font-bold text-text-900 border-b border-text-900 pb-1 bg-transparent cursor-pointer focus:outline-none"
            >
              <option value="stmt-dec25">Select a statement: Dec 14 - Dec 28, 2025</option>
              <option value="stmt-nov25">Nov 30 - Dec 13, 2025</option>
            </select>
          </div>

          {!current ? (
            <div className="space-y-2 w-48">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-5 w-44" />
            </div>
          ) : (
            <div className="text-right">
              <div className="text-[12px] text-text-500">{current.period}</div>
              <div className="mt-1 flex items-center justify-end gap-2">
                <StatusPill variant="published" label={current.status} />
                <span className="text-[18px] font-bold text-text-900">
                  ${current.netPayable.toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Payout Details card */}
        <div className="col-span-4 bg-white rounded-lg shadow-card border border-border-200/70 p-6">
          <h2 className="text-[16px] font-bold text-text-900 mb-3">
            Payout Details
          </h2>
          {!current ? (
            <div className="space-y-2.5">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
            <div className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-text-500">Payout date</span>
                <span className="font-medium text-text-900">{current.payoutDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-500">Beginning balance</span>
                <span className="font-medium text-text-900">{fmt(current.beginningBalance)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-500">Reserve</span>
                <span className="font-medium text-text-900">{fmt(current.reserve)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-border-200 font-bold text-text-900">
                <span>Net payable</span>
                <span>{fmt(current.netPayable)}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mb-4">
        <button
          type="button"
          onClick={showServerError}
          className="inline-flex items-center gap-1.5 text-[13px] text-text-500 underline hover:text-text-900 cursor-pointer"
        >
          <span>Report an issue</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Breakdown card */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 max-w-3xl">
        {!current ? (
          <div className="space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-5 w-full" />
            ))}
          </div>
        ) : (
          <div className="space-y-7">
            {/* Sales */}
            <section>
              <h3 className="text-[16px] font-bold text-text-900 mb-3">Sales</h3>
              <div className="space-y-2.5 text-[14px]">
                {[
                  { label: "Product price", val: current.sales.productPrice },
                  { label: "Shipping", val: current.sales.shipping },
                  { label: "Net tax collected", val: current.sales.netTaxCollected },
                  { label: "Net commission", val: current.sales.netCommission },
                  { label: "Net tax withheld", val: current.sales.netTaxWithheld },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-text-700">
                    <span>{row.label}</span>
                    <span>{fmt(row.val)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-text-700">
                  <span className="inline-flex items-center gap-1">
                    Total {brand.marketplaceName} funded savings
                    <Info className="w-3.5 h-3.5 text-text-400" />
                  </span>
                  <span>{fmt(current.sales.fundedSavings)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border-200 font-bold text-text-900">
                  <span>Total:</span>
                  <span>${current.sales.total.toFixed(2)}</span>
                </div>
              </div>
            </section>

            {/* Refunds */}
            <section className="pt-4 border-t border-border-200">
              <h3 className="text-[16px] font-bold text-text-900 mb-3">Refunds</h3>
              <div className="space-y-2.5 text-[14px]">
                {[
                  { label: "Product price", val: current.refunds.productPrice },
                  { label: "Shipping", val: current.refunds.shipping },
                  { label: "Net tax collected", val: current.refunds.netTaxCollected },
                  { label: "Commission", val: current.refunds.commission },
                  { label: "Net tax withheld", val: current.refunds.netTaxWithheld },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-text-700">
                    <span>{row.label}</span>
                    <span>{fmt(row.val)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-text-700">
                  <span className="inline-flex items-center gap-1">
                    Total {brand.marketplaceName} funded savings
                    <Info className="w-3.5 h-3.5 text-text-400" />
                  </span>
                  <span>{fmt(current.refunds.fundedSavings)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border-200 font-bold">
                  <span className="text-text-900">Total:</span>
                  <span className="text-red-600">{fmt(current.refunds.total)}</span>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </AppShell>
  );
}
