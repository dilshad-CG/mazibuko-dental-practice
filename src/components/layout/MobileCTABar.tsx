"use client";

import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { telHref, whatsappHref } from "@/lib/site";

/**
 * Sticky bottom conversion bar — visible on mobile only.
 * Three large tap targets: Call, WhatsApp (primary), Book.
 */
export function MobileCTABar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 lg:hidden">
      <div className="safe-bottom border-t border-slate-100 bg-white/90 px-3 pb-2 pt-2 backdrop-blur-lg">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={telHref}
            className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-brand-100 bg-brand-50 py-2.5 text-brand-700"
          >
            <Phone className="h-5 w-5" strokeWidth={2} />
            <span className="text-[11px] font-semibold">Call</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-[#25D366] py-2.5 text-white shadow-soft"
          >
            <MessageCircle className="h-5 w-5" strokeWidth={2} />
            <span className="text-[11px] font-semibold">WhatsApp</span>
          </a>
          <a
            href="#contact"
            className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-brand-700 py-2.5 text-white shadow-soft"
          >
            <CalendarCheck className="h-5 w-5" strokeWidth={2} />
            <span className="text-[11px] font-semibold">Book</span>
          </a>
        </div>
      </div>
    </div>
  );
}
