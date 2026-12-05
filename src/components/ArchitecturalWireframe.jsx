import React from 'react';
import { Lock, ShieldCheck, Smartphone, ShoppingBag, Globe, Check } from 'lucide-react';

/**
 * Bespoke CSS + SVG architectural wireframe preview.
 * Replaces generic stock photos with crisp productized UI blueprints.
 */
export default function ArchitecturalWireframe({ type = 'ecommerce', domain = 'bisniskita.id', compact = false }) {
  if (type === 'mobile') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] ${
          compact ? 'h-36 p-3' : 'h-56 p-4'
        } flex items-center justify-center`}
      >
        <div className="absolute inset-0 bg-swiss-grid opacity-70" />
        {/* Phone frame */}
        <div
          className={`relative z-10 flex flex-col rounded-xl border border-[#0F172A]/20 bg-white shadow-xs ${
            compact ? 'w-32 h-28 p-2' : 'w-44 h-48 p-3'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1.5">
            <div className="flex items-center gap-1">
              <Smartphone className="h-3 w-3 text-[#0D9488]" />
              <span className="font-mono-tabular text-[9px] font-semibold text-[#0F172A]">POS KASIR v2</span>
            </div>
            <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-1.5">
              <div className="h-1.5 w-8 rounded bg-[#CBD5E1]" />
              <div className="mt-1 font-mono-tabular text-[9px] font-bold text-[#0F172A]">Rp 185K</div>
            </div>
            <div className="rounded border border-[#0D9488]/30 bg-[#CCFBF1]/40 p-1.5">
              <div className="h-1.5 w-7 rounded bg-[#0D9488]/40" />
              <div className="mt-1 font-mono-tabular text-[9px] font-bold text-[#0D9488]">SYNC OK</div>
            </div>
          </div>

          {!compact && (
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between rounded border border-[#E2E8F0] px-2 py-1">
                <span className="h-1.5 w-14 rounded bg-[#94A3B8]" />
                <span className="font-mono-tabular text-[9px] text-[#334155]">2x</span>
              </div>
              <div className="flex items-center justify-between rounded border border-[#E2E8F0] px-2 py-1">
                <span className="h-1.5 w-12 rounded bg-[#CBD5E1]" />
                <span className="font-mono-tabular text-[9px] text-[#334155]">1x</span>
              </div>
            </div>
          )}

          <div className="mt-auto flex items-center justify-between rounded bg-[#0F172A] px-2 py-1 text-white">
            <span className="text-[8px] font-semibold uppercase tracking-wider">Cetak Struk</span>
            <span className="font-mono-tabular text-[8px] text-[#5EEAD4]">BT-58mm</span>
          </div>
        </div>

        {/* Floating spec badge */}
        <div className="absolute bottom-2 right-2 z-10 rounded border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono-tabular text-[10px] font-medium text-[#334155]">
          APK + Cloud POS
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] ${
        compact ? 'h-36 p-3' : 'h-56 p-4'
      } flex flex-col justify-between`}
    >
      <div className="absolute inset-0 bg-swiss-grid opacity-70" />

      {/* Browser Architectural Shell */}
      <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-lg border border-[#CBD5E1] bg-white">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5">
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
          </div>
          <div className="flex items-center gap-1 rounded border border-[#E2E8F0] bg-white px-2 py-0.5">
            <Lock className="h-2.5 w-2.5 text-[#0D9488]" />
            <span className="font-mono-tabular text-[10px] text-[#334155]">https://{domain}</span>
          </div>
          <span className="font-mono-tabular text-[9px] font-semibold text-[#0D9488]">TLS 1.3</span>
        </div>

        {/* Wireframe Content Body */}
        {type === 'landing' && (
          <div className="flex flex-1 flex-col justify-between p-3">
            <div className="flex items-center justify-between">
              <div className="h-2 w-16 rounded bg-[#0F172A]" />
              <div className="flex gap-1.5">
                <div className="h-2 w-8 rounded bg-[#E2E8F0]" />
                <div className="h-2 w-10 rounded bg-[#0D9488]/30" />
              </div>
            </div>
            <div className="my-auto grid grid-cols-12 gap-2 pt-2">
              <div className="col-span-7 space-y-1.5">
                <div className="h-2.5 w-4/5 rounded bg-[#0F172A]" />
                <div className="h-2 w-full rounded bg-[#CBD5E1]" />
                <div className="h-2 w-3/4 rounded bg-[#CBD5E1]" />
                <div className="mt-2 inline-flex items-center gap-1 rounded bg-[#EA580C] px-2 py-1 text-[9px] font-semibold text-white">
                  <span>Order via WA</span>
                </div>
              </div>
              <div className="col-span-5 flex flex-col justify-center rounded border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-2">
                <div className="mx-auto h-6 w-6 rounded-full bg-[#CCFBF1] flex items-center justify-center">
                  <Globe className="h-3.5 w-3.5 text-[#0D9488]" />
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded bg-[#E2E8F0]" />
                <div className="mt-1 h-1.5 w-2/3 mx-auto rounded bg-[#E2E8F0]" />
              </div>
            </div>
          </div>
        )}

        {type === 'compro' && (
          <div className="flex flex-1 flex-col justify-between p-3">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-1.5">
              <div className="h-2 w-14 rounded bg-[#0F172A]" />
              <div className="flex gap-1">
                <span className="h-1.5 w-6 rounded bg-[#CBD5E1]" />
                <span className="h-1.5 w-6 rounded bg-[#CBD5E1]" />
                <span className="h-1.5 w-6 rounded bg-[#CBD5E1]" />
                <span className="h-1.5 w-6 rounded bg-[#0D9488]" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2">
              {[1, 2, 3].map((item) => (
                <div key={item} className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-1.5">
                  <div className="h-6 w-full rounded bg-[#E2E8F0]/80" />
                  <div className="mt-1.5 h-1.5 w-3/4 rounded bg-[#94A3B8]" />
                  <div className="mt-1 h-1 w-1/2 rounded bg-[#CBD5E1]" />
                </div>
              ))}
            </div>
            {!compact && (
              <div className="mt-2 flex items-center justify-between rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1">
                <span className="font-mono-tabular text-[9px] text-[#334155]">CMS Admin • 6 Halaman</span>
                <span className="font-mono-tabular text-[9px] font-semibold text-[#0D9488]">GA4 Active</span>
              </div>
            )}
          </div>
        )}

        {type === 'ecommerce' && (
          <div className="flex flex-1 flex-col justify-between p-3">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-1.5">
              <div className="flex items-center gap-1.5">
                <ShoppingBag className="h-3 w-3 text-[#0D9488]" />
                <span className="font-mono-tabular text-[9px] font-bold text-[#0F172A]">STOREFRONT</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="rounded bg-[#CCFBF1] px-1.5 py-0.5 font-mono-tabular text-[8px] font-semibold text-[#0D9488]">
                  QRIS • VA
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 py-2">
              {[
                { label: 'SKU-01', price: 'Rp 120K' },
                { label: 'SKU-02', price: 'Rp 245K' },
                { label: 'SKU-03', price: 'Rp 89K' },
              ].map((prod) => (
                <div key={prod.label} className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-1.5">
                  <div className="flex h-6 items-center justify-center rounded bg-white border border-[#E2E8F0]">
                    <span className="font-mono-tabular text-[8px] text-[#94A3B8]">{prod.label}</span>
                  </div>
                  <div className="mt-1 font-mono-tabular text-[9px] font-bold text-[#0F172A]">{prod.price}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-1">
              <div className="flex items-center gap-1 text-[9px] text-[#334155]">
                <Check className="h-2.5 w-2.5 text-[#0D9488]" />
                <span>Ongkir Otomatis</span>
              </div>
              <span className="flex items-center gap-1 font-mono-tabular text-[8px] font-semibold text-[#0D9488]">
                <ShieldCheck className="h-2.5 w-2.5" /> PCI-DSS
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
