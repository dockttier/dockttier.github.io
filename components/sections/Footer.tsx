import { Logo } from "@/components/brand/Logo";
import { AUTHOR } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <Logo height={22} />
          <span className="hidden h-4 w-px bg-border sm:block" />
          <p className="text-sm text-muted">
            Built with Go and Docker · Open Source
          </p>
        </div>
        <p className="text-sm text-muted">
          © {year} {AUTHOR}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
