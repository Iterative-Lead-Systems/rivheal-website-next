"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useContactModal } from "@/stores/contactModalStore";

const SUPPORT_EMAIL = "info@rivheal.com";

export default function ContactSupportModal() {
  const { open, closeModal } = useContactModal();
  const [copied, setCopied] = useState(false);
  // Keep the modal mounted while it animates out
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const frame = requestAnimationFrame(() =>
        requestAnimationFrame(() => setVisible(true)),
      );
      return () => cancelAnimationFrame(frame);
    }
    setVisible(false);
    const timer = setTimeout(() => setMounted(false), 200);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeModal]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
    } catch {
      // Fallback for browsers without the async clipboard API
      const input = document.createElement("input");
      input.value = SUPPORT_EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[60] bg-foreground/50 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={closeModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className={`bg-background rounded-2xl max-w-md w-full p-6 shadow-elevated border border-border transition-all duration-200 ease-out motion-reduce:transition-none ${
          visible
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-2"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            id="contact-modal-title"
            className="text-lg font-display font-bold text-foreground"
          >
            Contact RivHeal Support
          </h3>
          <button
            onClick={closeModal}
            aria-label="Close"
            className="text-muted-foreground hover:text-foreground hover:bg-muted p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm">
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
            <p className="font-semibold mb-1">
              Are you hospital or clinic staff?
            </p>
            <p className="text-xs leading-relaxed">
              Please contact your designated{" "}
              <strong>Hospital Administrator</strong> first for login resets,
              missing permissions, or branch issues. They can escalate technical
              issues directly to RivHeal.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-muted/50 border border-border">
            <p className="font-semibold text-foreground mb-1">
              Patients & Hospital Administrators
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              Reach our support desk directly via email and include your account
              name or hospital branch.
            </p>
            <div className="flex items-center justify-between bg-background px-3 py-2 rounded-xl border border-border">
              <span className="font-medium text-foreground">
                {SUPPORT_EMAIL}
              </span>
              <button
                onClick={copyEmail}
                className="text-xs font-semibold text-primary hover:bg-primary/15 px-2.5 py-1 rounded-lg bg-primary/10 transition-colors"
              >
                {copied ? "Copied!" : "Copy Email"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={closeModal}
            className="px-4 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
          >
            Close
          </button>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Open Email App
          </a>
        </div>
      </div>
    </div>
  );
}
