"use client";

import React, { useState } from "react";
import { Award, Info, ShieldCheck, Tag } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Banner } from "@/components/ui/Banner";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { StatusPill } from "@/components/ui/StatusPill";

export default function BrandManagerPage() {
  const [search, setSearch] = useState("");

  return (
    <AppShell>
      <PageHeader
        title="Brand Manager"
        actions={
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue-600">
            Become a registered brand owner on Brand Portal
            <Info className="w-4 h-4" />
          </span>
        }
      />

      <div className="grid grid-cols-3 gap-4 mb-5">
        {[
          {
            icon: <ShieldCheck className="w-5 h-5 text-blue-600" />,
            title: "Protect your brand",
            desc: "Safeguard trademarks and intellectual property across listings.",
          },
          {
            icon: <Award className="w-5 h-5 text-blue-600" />,
            title: "Build brand trust",
            desc: "Unlock rich brand content and enhanced storefronts.",
          },
          {
            icon: <Tag className="w-5 h-5 text-blue-600" />,
            title: "Manage permissions",
            desc: "Control which sellers are authorized to list your brand.",
          },
        ].map((c) => (
          <div key={c.title} className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              {c.icon}
            </div>
            <div>
              <div className="text-[15px] font-bold text-text-900">{c.title}</div>
              <p className="text-[13px] text-text-500 mt-0.5">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <Banner variant="info" className="mb-5">
        Please note: It may take up to 24 hours for newly approved brand registrations to appear here.
      </Banner>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <TableToolbar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search brands"
        />

        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-3 px-4">Brand</th>
              <th className="py-3 px-4">Brand privileges</th>
              <th className="py-3 px-4">Scope of ownership</th>
              <th className="py-3 px-4">Registration status</th>
              <th className="py-3 px-4">Expiration date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            <tr>
              <td className="py-3.5 px-4 font-bold text-text-900">Habiyan</td>
              <td className="py-3.5 px-4">Full Brand Owner</td>
              <td className="py-3.5 px-4">United States</td>
              <td className="py-3.5 px-4">
                <StatusPill variant="published" label="Approved" />
              </td>
              <td className="py-3.5 px-4">Dec 31, 2027</td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
