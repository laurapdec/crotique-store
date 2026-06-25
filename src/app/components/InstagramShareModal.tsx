"use client";

import { useState } from "react";

type InstagramShareModalProps = {
  open: boolean;
  message: string;
  instagramLink: string;
  onClose: () => void;
};

export default function InstagramShareModal({
  open,
  message,
  instagramLink,
  onClose,
}: InstagramShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-background p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 className="text-xl font-semibold text-deep">Share this message on Instagram</h3>
        <p className="mt-2 text-sm text-foreground/70">
          Copy and paste this message, then continue to Instagram DM.
        </p>

        <textarea
          readOnly
          value={message}
          className="mt-4 min-h-32 w-full rounded-xl border border-foreground/15 bg-cream p-3 text-sm text-foreground"
        />

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 rounded-full bg-deep px-4 py-3 text-sm font-medium text-cream transition-colors hover:bg-burnt"
          >
            {copied ? "Copied!" : "Copy message"}
          </button>
          <a
            href={instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex-1 rounded-full bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] px-4 py-3 text-center text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Go to Instagram DM
          </a>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-3 w-full text-sm font-medium text-foreground/70 transition-colors hover:text-deep"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
