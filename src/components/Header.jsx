import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'The Craft', href: '#the-craft' },
  { label: 'Living Spaces', href: '#living-spaces' },
  { label: 'Photo Journal', href: '#photo-journal' },
  { label: 'Birding & Table', href: '#birding-table' },
  { label: 'Reach Pangot', href: '#reach-pangot' },
];

export default function Header({ onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2">
      <div className="flex items-center justify-between rounded-full border border-[#1E241E]/10 bg-[#F6F2EA]/85 px-5 py-3 shadow-sm backdrop-blur-md">
        {/* Custom SVG Kath Kuni Monogram + Brand */}
        <a
          href="#top"
          className="flex items-center gap-3 text-[#1E241E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5B78]"
          aria-label="Odiyar House and Farms Home"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            {/* Interlocking Kath Kuni wood-and-stone joint */}
            <rect x="4" y="4" width="24" height="24" stroke="#1E241E" strokeWidth="1.5" />
            <path d="M4 12H28M4 20H28" stroke="#8C4A32" strokeWidth="1.5" />
            <path d="M12 4V28M20 4V28" stroke="#3B5B78" strokeWidth="1.5" />
            <rect x="12" y="12" width="8" height="8" fill="#1E241E" fillOpacity="0.08" />
          </svg>
          <span className="font-editorial-serif text-lg font-medium tracking-wide uppercase">
            Odiyar House
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wider text-[#5A6158] uppercase transition-colors hover:text-[#1E241E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="rounded-full bg-[#1E241E] px-5 py-2 text-xs font-medium tracking-wider text-[#F6F2EA] uppercase transition-colors hover:bg-[#3B5B78] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5B78]"
          >
            Reserve a Stay
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1E241E]/15 text-[#1E241E] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="mt-2 flex flex-col gap-3 rounded-2xl border border-[#1E241E]/10 bg-[#F6F2EA]/95 p-5 shadow-lg backdrop-blur-md lg:hidden"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-[#1E241E]/10 pb-2 text-sm font-medium tracking-wide text-[#1E241E] last:border-b-0 last:pb-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
