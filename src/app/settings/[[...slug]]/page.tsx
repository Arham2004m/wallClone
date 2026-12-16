"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Bell,
  Building2,
  CheckCircle2,
  Copy,
  CreditCard,
  FileText,
  Landmark,
  Receipt,
  Settings,
  ShieldCheck,
  Truck,
  User,
  Users,
  X,
} from "lucide-react";
import { RightEdgeWidgets } from "@/components/shell/RightEdgeWidgets";
import { SlideOverPanels } from "@/components/shell/SlideOverPanels";
import { StatusPill } from "@/components/ui/StatusPill";
import { EmptyState } from "@/components/ui/EmptyState";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

interface SettingsItem {
  slug: string;
  label: string;
  icon: React.ReactNode;
}

const settingsGroups: { group: string; items: SettingsItem[] }[] = [
  {
    group: "Account",
    items: [
      { slug: "account/personal-info", label: "My Profile", icon: <User className="w-4 h-4" /> },
      { slug: "account/notifications", label: "Notification Settings", icon: <Bell className="w-4 h-4" /> },
      { slug: "account/health", label: "Health and Compliance", icon: <ShieldCheck className="w-4 h-4" /> },
    ],
  },
  {
    group: "Partner Profile",
    items: [
      { slug: "partner/company", label: "Company Info", icon: <Building2 className="w-4 h-4" /> },
      { slug: "partner/contacts", label: "Manage Contacts", icon: <Users className="w-4 h-4" /> },
      { slug: "partner/taxes", label: "Taxes", icon: <Receipt className="w-4 h-4" /> },
      { slug: "partner/business", label: "Business Information", icon: <FileText className="w-4 h-4" /> },
    ],
  },
  {
    group: "Shipping Profile",
    items: [
      { slug: "shipping/fulfillment", label: "Seller Fulfillment", icon: <Truck className="w-4 h-4" /> },
      { slug: "shipping/info", label: "Shipping Info", icon: <Truck className="w-4 h-4" /> },
      { slug: "shipping/simplified", label: "Simplified Shipping Settings", icon: <Settings className="w-4 h-4" /> },
      { slug: "shipping/templates", label: "Shipping Templates", icon: <FileText className="w-4 h-4" /> },
      { slug: "shipping/ship-with", label: `Ship with ${brand.marketplaceName}`, icon: <Truck className="w-4 h-4" /> },
      { slug: "shipping/multichannel", label: "Multichannel Setup", icon: <Settings className="w-4 h-4" /> },
      { slug: "shipping/returns", label: "Returns", icon: <Truck className="w-4 h-4" /> },
      { slug: "shipping/imports", label: `${brand.marketplaceName} Imports`, icon: <Truck className="w-4 h-4" /> },
    ],
  },
  {
    group: "Administrator Options",
    items: [
      { slug: "admin/permissions", label: "People and Permissions", icon: <Users className="w-4 h-4" /> },
      { slug: "admin/approvals", label: "Approvals", icon: <ShieldCheck className="w-4 h-4" /> },
    ],
  },
  {
    group: "Financial Settings",
    items: [
      { slug: "finance/billing", label: "Billing Details", icon: <CreditCard className="w-4 h-4" /> },
      { slug: "finance/payment-info", label: "Payment Info", icon: <CreditCard className="w-4 h-4" /> },
      { slug: "finance/wallet", label: "Marketplace Wallet", icon: <Landmark className="w-4 h-4" /> },
    ],
  },
];

export default function SettingsPage() {
  return (
    <Suspense fallback={null}>
      <SettingsPageInner />
    </Suspense>
  );
}

function SettingsPageInner() {
  const params = useParams<{ slug?: string[] }>();
  const { showToast } = useToast();
  const [quickLearnOpen, setQuickLearnOpen] = useState(false);
  const [search, setSearch] = useState("");

  const activeSlug = params?.slug?.join("/") || "account/personal-info";
  const allItems = settingsGroups.flatMap((g) => g.items);
  const currentItem = allItems.find((i) => i.slug === activeSlug) ?? allItems[0];

  return (
    <div className="min-h-screen bg-bg-page text-text-900">
      {/* Blue 56px header bar */}
      <header className="fixed top-0 left-0 right-0 h-14 bg-[#0053E2] text-white z-40 px-6 flex items-center justify-center">
        <span className="text-[18px] font-bold">Account</span>
        <Link
          href="/home"
          aria-label="Close account settings"
          className="absolute right-6 p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </Link>
      </header>

      {/* Left settings nav */}
      <aside className="fixed top-14 bottom-0 left-0 w-[248px] bg-white border-r border-border-200 overflow-y-auto thin-scrollbar z-30">
        <div className="p-5 border-b border-border-200">
          <div className="text-[18px] font-bold text-text-900">
            Hi {brand.sellerName}
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(brand.partnerId);
              showToast("Copied");
            }}
            className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-text-700 hover:text-blue-600 cursor-pointer"
          >
            <span>{brand.partnerId}</span>
            <Copy className="w-3.5 h-3.5" />
          </button>
          <div className="mt-2">
            <StatusPill variant="published" label="Active" />
          </div>
        </div>

        <div className="py-3 space-y-4">
          {settingsGroups.map((grp) => (
            <div key={grp.group}>
              <div className="px-5 py-1.5 text-[12px] font-bold text-text-900">
                {grp.group}
              </div>
              <div>
                {grp.items.map((item) => {
                  const isActive = item.slug === activeSlug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/settings/${item.slug}`}
                      className={`h-9 px-5 flex items-center gap-2.5 text-[13px] transition-colors relative ${
                        isActive
                          ? "bg-blue-50 text-blue-600 font-semibold"
                          : "text-text-700 hover:bg-bg-hover"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600" />
                      )}
                      {item.icon}
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      <RightEdgeWidgets onOpenQuickLearn={() => setQuickLearnOpen(true)} />
      <SlideOverPanels
        activePanel={quickLearnOpen ? "quickLearn" : null}
        onClose={() => setQuickLearnOpen(false)}
      />

      {/* Main settings content */}
      <main className="pt-14 pl-[248px] min-h-screen">
        <div className="p-8 pr-14">
          {activeSlug === "account/personal-info" ? (
            <div className="grid grid-cols-12 gap-5">
              <div className="col-span-9 space-y-5">
                {/* Profile card */}
                <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 flex items-start justify-between">
                  <div className="flex items-start gap-5">
                    <div className="w-20 h-20 rounded-full bg-text-400/70 text-white flex items-center justify-center shrink-0">
                      <User className="w-10 h-10" />
                    </div>
                    <div>
                      <h2 className="text-[22px] font-bold text-text-900">
                        {brand.sellerHandle}
                      </h2>
                      <div className="mt-3 grid grid-cols-2 gap-x-14 gap-y-1 text-[13px]">
                        <div>
                          <div className="text-text-500">Email</div>
                          <div className="text-text-900 mt-0.5">{brand.sellerEmail}</div>
                        </div>
                        <div>
                          <div className="text-text-500">Phone</div>
                          <div className="text-text-500 mt-0.5">Not added yet</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast("Edit profile modal opened")}
                    className="text-[13px] text-text-700 underline cursor-pointer"
                  >
                    Edit
                  </button>
                </div>

                {/* Account card */}
                <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
                  <h3 className="text-[18px] font-bold text-text-900 mb-4">
                    Account
                  </h3>
                  <div className="divide-y divide-border-200 text-[13px]">
                    {[
                      { label: "Password", value: "••••••••••••", editable: true },
                      { label: "2-step verification channel", value: "Email", editable: true },
                      { label: "Default market view", value: "United States", editable: false },
                      { label: "Permissions", value: "Read and Write (US)", editable: false },
                      { label: "Cookie settings", value: "Managed by OneTrust", editable: true },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="py-3.5 flex items-center justify-between"
                      >
                        <div>
                          <div className="font-semibold text-text-900">{row.label}</div>
                          <div className="text-text-500 mt-0.5">{row.value}</div>
                        </div>
                        {row.editable && (
                          <button
                            type="button"
                            onClick={() => showToast(`Editing ${row.label}`)}
                            className="text-text-700 underline cursor-pointer"
                          >
                            Edit
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right About my profile card */}
              <div className="col-span-3">
                <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
                  <h3 className="text-[16px] font-bold text-text-900 mb-3">
                    About my profile
                  </h3>
                  <ul className="space-y-3 text-[13px] text-text-700">
                    {[
                      "These are your personal details and login credentials for your profile.",
                      "We'll use this information to contact you about your profile if needed.",
                      "Any updates you make to this profile will be effective immediately.",
                    ].map((txt) => (
                      <li key={txt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-text-500 shrink-0 mt-0.5" />
                        <span>{txt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : activeSlug === "admin/permissions" ? (
            <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 space-y-5">
              <h2 className="text-[22px] font-bold text-text-900">
                People and Permissions
              </h2>
              <TableToolbar
                searchValue={search}
                onSearchChange={setSearch}
                searchPlaceholder="Search users"
                onFiltersClick={() => showToast("Filters opened")}
              />
              <EmptyState
                illustration="padlock"
                title="Administrator access required"
                description="Contact your primary account owner to invite or manage team permissions."
              />
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 max-w-4xl">
              <h2 className="text-[22px] font-bold text-text-900 mb-4">
                {currentItem.label}
              </h2>
              <div className="divide-y divide-border-200 text-[13px]">
                {[
                  { label: "Status", value: "Configured & Active" },
                  { label: "Partner ID", value: brand.partnerId },
                  { label: "Primary Contact", value: `${brand.sellerHandle} (${brand.sellerEmail})` },
                  { label: "Market", value: "United States" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="py-4 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold text-text-900">{row.label}</div>
                      <div className="text-text-500 mt-0.5">{row.value}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast(`Editing ${row.label}`)}
                      className="text-text-700 underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
