"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

const steps = ["Product type", "Details", "Images", "Price & shipping"];

export default function NewCatalogItemPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("14.99");

  return (
    <AppShell>
      <PageHeader
        title="Add single item"
        subtitle="Create a new item listing in your catalog."
      />

      {/* Stepper */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-4 mb-6 flex items-center justify-between">
        {steps.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(idx)}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <span
              className={`w-7 h-7 rounded-full text-[13px] font-bold flex items-center justify-center ${
                idx <= step
                  ? "bg-blue-600 text-white"
                  : "bg-bg-hover text-text-500"
              }`}
            >
              {idx + 1}
            </span>
            <span
              className={`text-[14px] ${
                idx === step ? "font-bold text-text-900" : "text-text-500"
              }`}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Form card */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 space-y-5 mb-20">
        <h2 className="text-[18px] font-bold text-text-900">
          {steps[step]}
        </h2>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="block text-[13px] font-semibold text-text-700 mb-1.5">
              Product Name
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Organic Mint Herbal Tea, 20 Ct"
              className="w-full h-10 px-3 border border-text-400 rounded text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-text-700 mb-1.5">
              Seller SKU
            </label>
            <input
              type="text"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="e.g., Habiyan-48"
              className="w-full h-10 px-3 border border-text-400 rounded text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-text-700 mb-1.5">
              Price (USD)
            </label>
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full h-10 px-3 border border-text-400 rounded text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-text-700 mb-1.5">
              GTIN / UPC
            </label>
            <input
              type="text"
              placeholder="14-digit GTIN"
              className="w-full h-10 px-3 border border-text-400 rounded text-[14px]"
            />
          </div>
        </div>
      </div>

      {/* Sticky footer */}
      <div className="fixed bottom-0 left-[248px] right-0 bg-white border-t border-border-200 px-8 py-3.5 flex items-center justify-end gap-3 z-20">
        <Button
          variant="outline"
          onClick={() => {
            showToast("Saved as draft");
            router.push("/catalog");
          }}
        >
          Save as draft
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            showToast("Item submitted for publishing");
            router.push("/catalog");
          }}
        >
          Submit
        </Button>
      </div>
    </AppShell>
  );
}
