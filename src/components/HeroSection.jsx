import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Activity, Plus } from 'lucide-react';
import { PACKAGES } from '../data/storefrontData';
import { formatRupiah } from '../utils/formatters';
import ArchitecturalWireframe from './ArchitecturalWireframe';

export default function HeroSection({
  onScrollToCatalog,
  onSimulateTracker,
  onQuickAddPackage,
}) {
  // Default to Company Profile & Katalog Pro (5 Hari Kerja) to match prompt example
  const [selectedPkgId, setSelectedPkgId] = useState('pkg-company-pro');
  const [includeGateway, setIncludeGateway] = useState(false);

  const selectedPkg = PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[1];
  const estimatedDays = selectedPkg.slaDays + (includeGateway ? 1 : 0);
  const estimatedPrice = selectedPkg.price + (includeGateway ? 500000 : 0);

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] bg-swiss-grid">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#0D9488]/30 bg-[#CCFBF1] px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
              <span className="font-mono-tabular text-[11px] font-bold tracking-wide text-[#0F172A]">
                PRODUCTIZED WEB &amp; APP STOREFRONT • SLA 3–14 HARI
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
              Pesan Website &amp; Aplikasi Bisnis Semudah Belanja Online.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Harga paket transparan tanpa negosiasi panjang. Sudah termasuk domain, cloud hosting,
              sertifikat SSL, dan perlindungan data standar UU PDP.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onScrollToCatalog}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#C2410C] cursor-pointer"
              >
                <span>Lihat Katalog Paket</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onSimulateTracker}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-bold text-[#0F172A] transition-colors hover:border-[#0D9488] hover:text-[#0D9488] cursor-pointer"
              >
                <Activity className="h-4 w-4 text-[#0D9488]" />
                <span>Simulasi Lacak Proyek</span>
              </button>
            </div>

            {/* Trust Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E2E8F0] pt-5 text-xs font-semibold text-[#334155]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                Garansi Bug 30 Hari
              </span>
              <span className="text-[#CBD5E1]">•</span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                Enkripsi AES-256
              </span>
              <span className="text-[#CBD5E1]">•</span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                Pembayaran Tersertifikasi PCI-DSS
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Live Package Configurator / Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
              {/* Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5">
                <div>
                  <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                    LIVE PACKAGE CONFIGURATOR
                  </span>
                  <h2 className="text-sm font-bold text-[#0F172A]">
                    Pratinjau Arsitektur &amp; SLA
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#CCFBF1] px-2.5 py-1 font-mono-tabular text-[11px] font-semibold text-[#0F172A]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
                  SSL/TLS Active • UU PDP Compliant
                </span>
              </div>

              {/* Package Switcher Tabs */}
              <div className="mt-3.5 grid grid-cols-2 gap-1.5">
                {PACKAGES.map((pkg) => {
                  const active = pkg.id === selectedPkgId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`rounded-md border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0D9488] bg-[#CCFBF1]/35 text-[#0F172A]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="truncate text-xs font-bold">{pkg.name}</div>
                      <div className="font-mono-tabular text-[10px] text-[#0D9488] font-semibold">
                        {formatRupiah(pkg.price)}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Miniature Wireframe Preview */}
              <div className="mt-3.5">
                <ArchitecturalWireframe
                  type={selectedPkg.wireframeType}
                  domain={
                    selectedPkg.wireframeType === 'ecommerce'
                      ? 'tokobisnis.id'
                      : selectedPkg.wireframeType === 'landing'
                      ? 'promo-umkm.id'
                      : 'perusahaan.id'
                  }
                  compact
                />
              </div>

              {/* Live Add-on Toggle inside Configurator */}
              <label className="mt-3.5 flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 cursor-pointer hover:border-[#0D9488]">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={includeGateway}
                    onChange={(e) => setIncludeGateway(e.target.checked)}
                    className="h-4 w-4 rounded border-[#CBD5E1] accent-[#0D9488]"
                  />
                  <span className="text-xs font-semibold text-[#0F172A]">
                    + Integrasi Payment Gateway Midtrans/Xendit
                  </span>
                </div>
                <span className="font-mono-tabular text-[11px] font-semibold text-[#0D9488]">
                  +Rp 500rb
                </span>
              </label>

              {/* Real-time SLA Counter & Price Summary */}
              <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#334155]">
                    <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                    <span>Estimasi Selesai:</span>
                  </div>
                  <div className="font-mono-tabular mt-0.5 text-sm font-bold text-[#0F172A]">
                    {estimatedDays} Hari Kerja
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-medium text-[#64748B]">Harga Paket</div>
                  <div className="font-mono-tabular text-base font-extrabold text-[#0F172A]">
                    {formatRupiah(estimatedPrice)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onQuickAddPackage(
                    selectedPkg,
                    includeGateway ? ['addon-payment-gateway'] : []
                  )
                }
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0D9488] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Pesan Konfigurasi Ini ke Keranjang</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
