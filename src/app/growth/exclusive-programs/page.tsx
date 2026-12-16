"use client";

import React from "react";
import { Award, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

const programs = [
  {
    title: `${brand.marketplaceName} Business`,
    desc: "Reach B2B buyers with volume pricing and tax-exempt purchasing.",
    enrolled: true,
    icon: <Award className="w-6 h-6 text-blue-600" />,
  },
  {
    title: "Fast & Free Shipping Badge",
    desc: "Offer 2-day delivery across eligible US regions to boost conversion.",
    enrolled: true,
    icon: <Truck className="w-6 h-6 text-blue-600" />,
  },
  {
    title: "Restored & Refurbished",
    desc: "Sell certified pre-owned electronics and home appliances.",
    enrolled: false,
    icon: <ShieldCheck className="w-6 h-6 text-text-700" />,
  },
  {
    title: "Creator Affiliate Program",
    desc: "Partner with verified content creators to drive social traffic.",
    enrolled: false,
    icon: <Sparkles className="w-6 h-6 text-text-700" />,
  },
];

export default function ExclusiveProgramsPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader
        title="Exclusive Programs"
        subtitle="Discover specialized programs to expand your reach and unlock seller benefits."
      />

      <div className="grid grid-cols-2 gap-5">
        {programs.map((p) => (
          <div
            key={p.title}
            className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                  {p.icon}
                </div>
                {p.enrolled && <StatusPill variant="enrolled" label="Enrolled" />}
              </div>
              <h3 className="text-[16px] font-bold text-text-900">{p.title}</h3>
              <p className="mt-1.5 text-[13px] text-text-500">{p.desc}</p>
            </div>

            <div className="mt-5">
              {p.enrolled ? (
                <button
                  type="button"
                  onClick={() => showToast(`Managing ${p.title}`)}
                  className="text-[13px] text-blue-500 underline cursor-pointer"
                >
                  View program details
                </button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => showToast(`Learn more about ${p.title}`)}
                >
                  Learn more
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
