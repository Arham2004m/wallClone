"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";

export default function SemPage() {
  const { showToast } = useToast();
  const [open, setOpen] = useState(true);

  return (
    <AppShell>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        footer={
          <Button variant="primary" onClick={() => setOpen(false)}>
            Get started
          </Button>
        }
      >
        <div className="text-center space-y-3">
          <div className="h-32 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-[18px]">
            Search Engine Marketing
          </div>
          <h3 className="text-[20px] font-bold text-text-900">
            Welcome to Search Engine Marketing
          </h3>
          <p className="text-[14px] text-text-500">
            Reach shoppers searching on Google and Bing and bring them straight to your listings.
          </p>
        </div>
      </Modal>

      <PageHeader title="Search Engine Marketing" />

      <div className="bg-navy-900 text-white rounded-xl p-8 mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-[26px] font-bold">Reach shoppers on search engines</h2>
          <p className="mt-2 text-[14px] text-white/80">
            Set a monthly budget and let automated bidding optimize for conversions.
          </p>
        </div>
        <Button variant="primary" onClick={() => showToast("SEM campaign created")}>
          Set budget
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <h3 className="text-[16px] font-bold text-text-900 mb-3">SEM Campaigns</h3>
        <div className="text-[14px] text-text-500 py-6 text-center">
          No SEM campaigns active. Click &quot;Set budget&quot; above to begin.
        </div>
      </div>
    </AppShell>
  );
}
