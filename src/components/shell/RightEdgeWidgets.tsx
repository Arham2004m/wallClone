"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

interface RightEdgeWidgetsProps {
  onOpenQuickLearn: () => void;
}

export function RightEdgeWidgets({ onOpenQuickLearn }: RightEdgeWidgetsProps) {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackOpen(false);
    setFeedbackText("");
    showToast("Thank you for your feedback!");
  };

  return (
    <>
      <div className="fixed right-0 top-[290px] z-30 flex flex-col items-end gap-1.5">
        <button
          type="button"
          onClick={onOpenQuickLearn}
          className="w-8 h-[88px] bg-grey-chip hover:bg-[#57585b] text-white rounded-l flex items-center justify-center shadow cursor-pointer transition-colors"
          aria-label="Quick Learn"
        >
          <span className="-rotate-90 whitespace-nowrap text-[12px] font-bold tracking-wide">
            Quick Learn
          </span>
        </button>

        <div className="relative w-full flex justify-end">
          <span className="absolute -top-3.5 right-3 z-10 w-5 h-5 rounded-full bg-yellow-400 text-text-900 text-[10px] font-bold flex items-center justify-center shadow-sm">
            10
          </span>
          <button
            type="button"
            onClick={() => setFeedbackOpen(true)}
            className="w-8 h-[88px] bg-grey-chip hover:bg-[#57585b] text-white rounded-l flex items-center justify-center shadow cursor-pointer transition-colors"
            aria-label="Feedback"
          >
            <span className="-rotate-90 whitespace-nowrap text-[12px] font-bold tracking-wide">
              Feedback
            </span>
          </button>
        </div>
      </div>

      <Modal
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        title="Share your feedback"
        footer={
          <>
            <Button variant="outline" onClick={() => setFeedbackOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
              disabled={!feedbackText.trim()}
            >
              Submit feedback
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <p className="text-[14px] text-text-700">
            Tell us what you think about Seller Center or how we can improve this page.
          </p>
          <textarea
            rows={4}
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="Write your feedback here..."
            className="w-full border border-border-300 rounded p-3 text-[14px] text-text-900 placeholder:text-text-500 focus:outline-none focus:border-blue-600"
          />
        </form>
      </Modal>
    </>
  );
}
