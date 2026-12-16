"use client";

import React from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { useToast } from "@/components/ui/Toast";

export default function ConnectedAppsPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader
        title="Connected apps"
        subtitle={
          <span>
            Manage your Marketplace apps here. To view previously connected apps, visit{" "}
            <button
              type="button"
              onClick={() => showToast("Developer Portal opened")}
              className="text-text-700 underline cursor-pointer"
            >
              Developer Portal.
            </button>
          </span>
        }
      />

      <div className="mt-6 text-[18px] font-bold text-text-900">
        No Apps connected.
      </div>
    </AppShell>
  );
}
