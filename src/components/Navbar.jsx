import React from 'react';
import { Coffee, ShoppingBag, Menu, X } from 'lucide-react';

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenMenu,
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE0D5]/80 bg-[#FAF7F2]/85 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#bosh-sahifa"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#211510] text-[#FAF7F2] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#C48349]">
            <Coffee className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-tight text-[#211510]">
              Qahva San&apos;ati
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C48349]">
              Specialty Coffee
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#bosh-sahifa"
            className="text-sm font-medium text-[#211510]/80 transition-colors hover:text-[#C48349]"
          >
            Bosh sahifa
          </a>
          <a
            href="#biz-haqimizda"
            className="text-sm font-medium text-[#211510]/80 transition-colors hover:text-[#C48349]"
          >
            Biz haqimizda
          </a>
          <a
            href="#filiallar"
            className="text-sm font-medium text-[#211510]/80 transition-colors hover:text-[#C48349]"
          >
            Filiallar
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMenu}
            className="hidden cursor-pointer rounded-2xl bg-[#C48349] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#A66832] hover:shadow-md active:scale-[0.98] sm:inline-flex"
          >
            Menyuni ochish
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Savatchani ochish"
            className="relative flex cursor-pointer items-center gap-2 rounded-2xl border border-[#EAE0D5] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#211510] shadow-xs transition-all hover:border-[#C48349]/50 hover:bg-[#FAF7F2]"
          >
            <ShoppingBag className="h-4.5 w-4.5 text-[#211510]" />
            <span className="hidden sm:inline">Savatcha</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C48349] px-1.5 text-[11px] font-bold text-white shadow-xs">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Navigatsiya menyusi"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-[#EAE0D5] bg-white text-[#211510] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[#EAE0D5] bg-[#FAF7F2]/95 px-4 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-3">
            <a
              href="#bosh-sahifa"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#211510] hover:bg-white"
            >
              Bosh sahifa
            </a>
            <a
              href="#biz-haqimizda"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#211510] hover:bg-white"
            >
              Biz haqimizda
            </a>
            <a
              href="#filiallar"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#211510] hover:bg-white"
            >
              Filiallar
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMenu();
              }}
              className="mt-1 w-full cursor-pointer rounded-2xl bg-[#C48349] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#A66832]"
            >
              Menyuni ochish
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
