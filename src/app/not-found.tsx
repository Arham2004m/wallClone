import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <AppShell>
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 py-12">
        <EmptyState
          illustration="magnifier"
          title="We can't find that page"
          description="The page you're looking for may have been moved or does not exist."
          cta={
            <Link href="/home">
              <Button variant="primary" size="lg">
                Go to Home
              </Button>
            </Link>
          }
        />
      </div>
    </AppShell>
  );
}
