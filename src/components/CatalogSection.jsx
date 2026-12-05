import React, { useState } from 'react';
import { Check, Clock, Plus, ShoppingCart, Eye, Layers } from 'lucide-react';
import { CATEGORIES, PACKAGES, ADD_ONS } from '../data/storefrontData';
import { formatRupiah } from '../utils/formatters';
import ArchitecturalWireframe from './ArchitecturalWireframe';

export default function CatalogSection({ onAddToCart, onOpenPackageDetail }) {
  const [activeCategory, setActiveCategory] = useState('Semua Paket');
  // Track selected add-ons per package card: { [pkgId]: string[] }
  const [cardAddOns, setCardAddOns] = useState({});

  const filteredPackages =
    activeCategory === 'Semua Paket'
      ? PACKAGES
      : PACKAGES.filter((pkg) => pkg.category === activeCategory);

  const toggleCardAddOn = (pkgId, addOnId) => {
    setCardAddOns((prev) => {
      const current = prev[pkgId] || [];
      const exists = current.includes(addOnId);
      return {
        ...prev,
        [pkgId]: exists ? current.filter((id) => id !== addOnId) : [...current, addOnId],
      };
    });
  };

  return (
    <section id="katalog" className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tabular inline-block rounded bg-[#CCFBF1] px-2.5 py-1 text-xs font-bold text-[#0F172A]">
              KATALOG LAYANAN PRODUCTIZED • FIXED PRICE
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Pilih Paket Website &amp; Aplikasi Siap Pakai
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#334155] sm:text-base">
              Setiap paket memiliki cakupan fitur, waktu pengerjaan (SLA), dan biaya tetap yang jelas.
              Tambahkan modul opsional sesuai kebutuhan bisnis Anda sebelum masuk ke keranjang.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter kategori paket layanan"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg border px-4 py-2 text-xs font-bold transition-colors cursor-pointer sm:text-sm ${
                    isActive
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#0D9488] hover:text-[#0F172A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredPackages.map((pkg) => {
            const selectedAddOnIds = cardAddOns[pkg.id] || [];
            const selectedAddOns = ADD_ONS.filter((a) => selectedAddOnIds.includes(a.id));
            const addOnTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
            const extraDays = selectedAddOns.reduce((sum, a) => sum + a.extraSlaDays, 0);
            const finalPrice = pkg.price + addOnTotal;
            const finalSlaDays = pkg.slaDays + extraDays;

            return (
              <article
                key={pkg.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#0D9488]"
              >
                <div>
                  {/* Top Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-semibold text-[#334155]">
                        {pkg.sku}
                      </span>
                      <span className="rounded bg-[#CCFBF1] px-2.5 py-0.5 text-[11px] font-bold text-[#0F172A]">
                        {pkg.category}
                      </span>
                    </div>
                    <span className="font-mono-tabular inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#0F172A]">
                      <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                      SLA: {finalSlaDays} Hari Kerja
                    </span>
                  </div>

                  {/* Wireframe Preview Thumbnail */}
                  <div className="mt-4">
                    <ArchitecturalWireframe
                      type={pkg.wireframeType}
                      domain={
                        pkg.wireframeType === 'ecommerce'
                          ? 'tokoanda.id'
                          : pkg.wireframeType === 'landing'
                          ? 'produk-umkm.id'
                          : 'perusahaan.id'
                      }
                      compact
                    />
                  </div>

                  {/* Title & Price */}
                  <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-extrabold text-[#0F172A]">{pkg.name}</h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                        {pkg.shortTagline}
                      </p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        {selectedAddOns.length > 0 ? 'Total Konfigurasi' : 'Harga Paket'}
                      </span>
                      <span className="font-mono-tabular text-2xl font-extrabold text-[#0F172A]">
                        {formatRupiah(finalPrice)}
                      </span>
                    </div>
                  </div>

                  {/* Core Features */}
                  <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                    <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#334155]">
                      <Layers className="h-3.5 w-3.5 text-[#0D9488]" />
                      <span>Cakupan Fitur Utama</span>
                    </div>
                    <ul className="space-y-2">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#334155]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Add-Ons Selector */}
                  <div className="mt-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                        Add-On Opsional
                      </span>
                      <span className="font-mono-tabular text-[11px] font-medium text-[#64748B]">
                        {selectedAddOns.length} dipilih
                      </span>
                    </div>

                    <div className="space-y-2">
                      {ADD_ONS.map((addon) => {
                        const checked = selectedAddOnIds.includes(addon.id);
                        return (
                          <label
                            key={addon.id}
                            className={`flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-xs transition-colors cursor-pointer ${
                              checked
                                ? 'border-[#0D9488] bg-white text-[#0F172A]'
                                : 'border-[#E2E8F0] bg-white/70 text-[#334155] hover:border-[#CBD5E1]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 font-medium">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleCardAddOn(pkg.id, addon.id)}
                                className="h-4 w-4 rounded border-[#CBD5E1] accent-[#0D9488]"
                              />
                              <span>+ {addon.label}</span>
                            </span>
                            <span className="font-mono-tabular shrink-0 font-bold text-[#0D9488]">
                              +{formatRupiah(addon.price)}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onOpenPackageDetail(pkg, selectedAddOnIds)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-xs font-bold text-[#0F172A] transition-colors hover:border-[#0D9488] hover:text-[#0D9488] cursor-pointer sm:w-40"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Lihat Detail</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onAddToCart(pkg, selectedAddOnIds)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C2410C] cursor-pointer"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>Tambah ke Keranjang</span>
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
