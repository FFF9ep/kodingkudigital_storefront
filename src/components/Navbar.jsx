import React, { useState } from 'react';
import { ShoppingBag, MessageSquare, Menu, X, Download } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenConsult,
  onOpenPrivacy,
  onOpenBrandKit,
  onNavigateSection,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Left: Bespoke Brand Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center group focus:outline-none"
          aria-label="KodingKu Digital — Kembali ke atas"
        >
          <BrandLogo variant="light" size="md" />
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi Utama">
          <button
            type="button"
            onClick={() => handleNavClick('katalog')}
            className="text-sm font-semibold text-[#334155] transition-colors hover:text-[#0F172A] cursor-pointer"
          >
            Katalog Paket
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('keamanan')}
            className="text-sm font-semibold text-[#334155] transition-colors hover:text-[#0F172A] cursor-pointer"
          >
            Keamanan Data
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('lacak')}
            className="text-sm font-semibold text-[#334155] transition-colors hover:text-[#0F172A] cursor-pointer"
          >
            Lacak Proyek
          </button>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-sm font-semibold text-[#334155] transition-colors hover:text-[#0D9488] cursor-pointer"
          >
            Kebijakan Privasi
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenBrandKit}
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#334155] transition-colors hover:border-[#0D9488] hover:text-[#0F172A] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#0D9488]" />
            <span>Unduh Aset Logo</span>
          </button>

          <button
            type="button"
            onClick={onOpenConsult}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0D9488] hover:text-[#0D9488] cursor-pointer"
          >
            <MessageSquare className="h-3.5 w-3.5 text-[#0D9488]" />
            <span>Konsultasi Gratis (Rp 0)</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang belanja, ${cartCount} item`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#5EEAD4]" />
            <span>Keranjang</span>
            <span className="font-mono-tabular rounded bg-[#0D9488] px-1.5 py-0.5 text-[11px] font-bold text-white">
              [{cartCount}]
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] p-2 text-[#0F172A] lg:hidden cursor-pointer"
            aria-label="Toggle Menu Navigasi"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-2.5">
            <button
              type="button"
              onClick={() => handleNavClick('katalog')}
              className="rounded-md px-3 py-2 text-left text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              Katalog Paket
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('keamanan')}
              className="rounded-md px-3 py-2 text-left text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              Keamanan Data
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('lacak')}
              className="rounded-md px-3 py-2 text-left text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              Lacak Proyek
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPrivacy();
              }}
              className="rounded-md px-3 py-2 text-left text-sm font-semibold text-[#0D9488] hover:bg-[#F8FAFC]"
            >
              Kebijakan Privasi (UU PDP)
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBrandKit();
              }}
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              <Download className="h-4 w-4 text-[#0D9488]" />
              <span>Unduh Aset Logo</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsult();
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#0D9488] bg-[#CCFBF1]/40 px-3 py-2.5 text-sm font-semibold text-[#0F172A]"
            >
              <MessageSquare className="h-4 w-4 text-[#0D9488]" />
              Konsultasi Gratis (Rp 0)
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
