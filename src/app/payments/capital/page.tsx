"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: `How does ${brand.marketplaceName} Capital eligibility work?`,
    a: "Eligibility is based on your recent sales volume, account health, and tenure on the marketplace.",
  },
  {
    q: "How are repayments collected?",
    a: "Repayments are automatically deducted as a fixed percentage of your scheduled payouts.",
  },
  {
    q: "Does checking offers affect my credit score?",
    a: "No, reviewing available capital offers has zero impact on your personal or business credit score.",
  },
];

export default function CapitalPage() {
  const { showToast } = useToast();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <AppShell>
      <PageHeader title="Capital" />

      <div className="bg-navy-900 text-white rounded-xl p-10 mb-6 flex items-center justify-between">
        <div className="max-w-lg">
          <div className="text-[12px] font-bold text-yellow-400 uppercase tracking-wider mb-2">
            {brand.marketplaceName} Capital
          </div>
          <h2 className="text-[32px] leading-[40px] font-bold">
            Get funding to grow your business
          </h2>
          <p className="mt-2.5 text-[14px] text-white/80">
            Access fast, flexible working capital tailored to your seller performance to restock inventory and scale faster.
          </p>
          <div className="mt-6">
            <Button
              variant="primary"
              size="lg"
              onClick={() => showToast("Checking capital offers...")}
            >
              Check offers
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 mb-6">
        {[
          { title: "Fast funding", desc: "Receive funds in as little as 2 business days after approval." },
          { title: "Flexible repayment", desc: "Repay automatically from your marketplace sales." },
          { title: "Transparent pricing", desc: "One flat fee with no hidden charges or compounding interest." },
        ].map((b) => (
          <div key={b.title} className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
            <h3 className="text-[15px] font-bold text-text-900">{b.title}</h3>
            <p className="mt-1.5 text-[13px] text-text-500">{b.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <h3 className="text-[18px] font-bold text-text-900 mb-3">
          Frequently asked questions
        </h3>
        <div className="divide-y divide-border-200">
          {faqs.map((f, idx) => (
            <div key={f.q} className="py-3">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left text-[14px] font-semibold text-text-900 cursor-pointer"
              >
                <span>{f.q}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openFaq === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <p className="mt-2 text-[13px] text-text-500">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
