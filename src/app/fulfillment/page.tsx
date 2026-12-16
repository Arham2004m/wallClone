"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

export default function FulfillmentOverviewPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <h1 className="text-[20px] font-bold text-text-900 mb-4">
        Welcome to {brand.fulfillmentShort}, {brand.sellerName}
      </h1>

      {/* Hero banner */}
      <div className="bg-white rounded-xl shadow-card border border-border-200/70 p-4 mb-7">
        <div className="bg-gradient-to-b from-[#EDF4FF] to-[#F7FAFF] rounded-lg px-8 py-9 relative overflow-hidden flex items-center justify-between">
          {/* Left truck SVG */}
          <div className="w-44 shrink-0 hidden md:flex items-end justify-center">
            <svg viewBox="0 0 160 100" className="w-40 h-24" fill="none">
              <rect x="8" y="24" width="96" height="54" rx="4" fill="#0053E2" />
              <path d="M104 42H136L148 58V78H104V42Z" fill="#FFC220" />
              <rect x="112" y="48" width="18" height="12" rx="2" fill="#041E42" />
              <circle cx="34" cy="82" r="10" fill="#2E2F32" />
              <circle cx="34" cy="82" r="4" fill="#FFFFFF" />
              <circle cx="126" cy="82" r="10" fill="#2E2F32" />
              <circle cx="126" cy="82" r="4" fill="#FFFFFF" />
              <text x="56" y="56" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                {brand.fulfillmentShort}
              </text>
            </svg>
          </div>

          {/* Center text */}
          <div className="text-center max-w-lg mx-auto">
            <div className="text-[14px] font-bold text-blue-600 mb-1">
              {brand.fulfillmentLong}
            </div>
            <h2 className="text-[32px] leading-[40px] font-bold text-text-900">
              Send your items to {brand.fulfillmentShort} today!
            </h2>
            <p className="mt-2 text-[14px] text-text-700">
              Tell us what you&apos;re sending and choose a carrier to get started.
            </p>
            <div className="mt-5 flex flex-col items-center gap-2.5">
              <Link href="/fulfillment/shipping-plans">
                <Button variant="primary" size="lg">
                  Send your inventory
                </Button>
              </Link>
              <button
                type="button"
                onClick={() => showToast(`Opened ${brand.fulfillmentShort} onboarding guide`)}
                className="text-[13px] text-blue-500 underline hover:text-blue-600 cursor-pointer"
              >
                How to send inventory to {brand.fulfillmentShort}
              </button>
            </div>
          </div>

          {/* Right delivery person SVG */}
          <div className="w-40 shrink-0 hidden md:flex items-end justify-center">
            <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none">
              <circle cx="60" cy="30" r="14" fill="#E0A97B" />
              <path d="M46 24C46 16 54 12 60 12C68 12 74 17 74 24H46Z" fill="#041E42" />
              <rect x="42" y="46" width="36" height="44" rx="6" fill="#041E42" />
              <rect x="34" y="64" width="52" height="32" rx="4" fill="#0071DC" />
              <rect x="46" y="74" width="28" height="10" rx="2" fill="#FFC220" />
            </svg>
          </div>
        </div>
      </div>

      {/* Add your details */}
      <h2 className="text-[18px] font-bold text-text-900 mb-4">
        Add your details
      </h2>
      <div className="grid grid-cols-3 gap-5 mb-7">
        {[
          {
            title: "Contact",
            desc: "We'll contact this person for inventory updates or questions.",
            btn: "Edit contact",
          },
          {
            title: "Returns",
            desc: `Tell us where to send returned ${brand.fulfillmentShort} inventory.`,
            btn: "Edit address",
          },
          {
            title: "Billing",
            desc: "We'll only use this if you have a negative balance after sales.",
            btn: "Edit billing",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[15px] font-bold text-text-900">{card.title}</h3>
                <StatusPill variant="success" label="Success" />
              </div>
              <p className="text-[13px] text-text-500">{card.desc}</p>
            </div>
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => showToast(`Opened ${card.title} settings`)}
              >
                {card.btn}
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* [design] Your MFS performance */}
      <h2 className="text-[18px] font-bold text-text-900 mb-3">
        Your {brand.fulfillmentShort} performance
      </h2>
      <KpiStrip
        className="mb-6"
        cells={[
          { label: "In-stock sales", value: "0%" },
          { label: "Sell-through rate", value: "0.00" },
          { label: "Inbound units", value: "84" },
          { label: "Active shipping plans", value: "1" },
        ]}
      />
    </AppShell>
  );
}
