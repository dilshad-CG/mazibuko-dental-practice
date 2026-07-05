import { Home, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/brand/Logo";
import { whatsappHref } from "@/lib/site";
import { withBase } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-mist px-6 text-center">
      <LogoMark className="h-16 w-16" />
      <p className="mt-6 font-display text-6xl font-extrabold text-brand-700">
        404
      </p>
      <h1 className="mt-2 font-display text-2xl font-bold text-ink">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-slate-500">
        The page you're looking for doesn't exist — but we're still here to help
        you smile. Let's get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href={withBase("/")} variant="primary" size="lg">
          <Home className="h-5 w-5" />
          Back to Home
        </Button>
        <Button
          href={whatsappHref}
          variant="whatsapp"
          size="lg"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp Us
        </Button>
      </div>
    </main>
  );
}
