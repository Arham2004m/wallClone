"use client";

import React from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { useToast } from "@/components/ui/Toast";

export default function MediaLibraryPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader
        title="Media Library"
        subtitle="Manage rich media assets such as 360-degree spins, product videos, and size charts for your catalog."
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 py-10">
        <EmptyState
          illustration="360"
          title="Increase customer engagement with your products"
          description="Add 360-degree images, videos, and rich media to boost conversion on your item pages."
          cta={
            <Dropdown
              trigger={
                <Button variant="primary" size="lg" hasDropdown>
                  Add Media
                </Button>
              }
              options={[
                { label: "Upload images", onClick: () => showToast("Image uploader opened") },
                { label: "Upload video", onClick: () => showToast("Video uploader opened") },
                { label: "360° spin set", onClick: () => showToast("360 spin uploader opened") },
              ]}
            />
          }
          secondaryLink={
            <button
              type="button"
              onClick={() => showToast("Opened Rich Media documentation")}
              className="text-[13px] text-blue-500 underline hover:text-blue-600 cursor-pointer"
            >
              Learn more about adding rich media
            </button>
          }
        />
      </div>
    </AppShell>
  );
}
