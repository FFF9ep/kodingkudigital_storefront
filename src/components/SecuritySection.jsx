import React from 'react';
import {
  Lock,
  CreditCard,
  UserCheck,
  FileSignature,
  ShieldCheck,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { SECURITY_PILLARS } from '../data/storefrontData';

const ICON_MAP = {
  Lock,
  CreditCard,
  UserCheck,
  FileSignature,
  ShieldCheck,
};

export default function SecuritySection({ onOpenPrivacy, onOpenNda }) {
  return (
    <section id="keamanan" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tabular inline-block rounded bg-[#CCFBF1] px-2.5 py-1 text-xs font-bold text-[#0F172A]">
              ARSITEKTUR KEAMANAN &amp; KEPATUHAN HUKUM
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              5 Pilar Perlindungan Data Pelanggan &amp; Kredensial Proyek
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#334155] sm:text-base">
              Standar teknis dan hukum yang diterapkan pada setiap pesanan untuk melindungi data
              pribadi, transaksi pembayaran, hingga source code bisnis Anda.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-bold text-[#0F172A] transition-colors hover:border-[#0D9488] hover:text-[#0D9488] cursor-pointer"
            >
              <FileText className="h-4 w-4 text-[#0D9488]" />
              <span>Baca Kebijakan UU PDP</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenNda}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-bold text-[#0F172A] transition-colors hover:border-[#0D9488] hover:text-[#0D9488] cursor-pointer"
            >
              <FileSignature className="h-4 w-4 text-[#0D9488]" />
              <span>Lihat Standar NDA Digital</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 5-Pillar Structured Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SECURITY_PILLARS.map((pillar, index) => {
            const IconComponent = ICON_MAP[pillar.iconName] || ShieldCheck;
            // First 3 pillars span 2 cols each on lg (total 6); last 2 pillars span 3 cols each on lg (total 6)
            const colSpanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <div
                key={pillar.id}
                className={`${colSpanClass} flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#0D9488]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0D9488]/25 bg-[#CCFBF1]/60 text-[#0D9488]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tabular rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-bold text-[#0F172A]">
                      {pillar.code}
                    </span>
                  </div>

                  <div className="mt-4">
                    <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                      {pillar.protocol}
                    </span>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0F172A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5">
                  <span className="text-xs font-semibold text-[#64748B]">Status Kontrol</span>
                  <span className="font-mono-tabular inline-flex items-center gap-1.5 rounded bg-[#CCFBF1] px-2 py-0.5 text-[11px] font-bold text-[#0F172A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                    {pillar.metric}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Concrete Data Isolation Flow Strip */}
        <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                ALUR ISOLASI DATA &amp; CREDENTIAL VAULT
              </span>
              <h3 className="mt-1 text-base font-bold text-[#0F172A]">
                Bagaimana Data Brief &amp; Pembayaran Anda Dipisahkan Secara Sistem
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:w-3/5">
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                <div className="font-mono-tabular text-[10px] font-bold text-[#64748B]">01 • INPUT BRIEF</div>
                <div className="mt-0.5 text-xs font-bold text-[#0F172A]">TLS 1.3 → Vault AES-256</div>
              </div>
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                <div className="font-mono-tabular text-[10px] font-bold text-[#64748B]">02 • PEMBAYARAN</div>
                <div className="mt-0.5 text-xs font-bold text-[#0F172A]">Tokenisasi PCI-DSS Gateway</div>
              </div>
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                <div className="font-mono-tabular text-[10px] font-bold text-[#64748B]">03 • SERAH TERIMA</div>
                <div className="mt-0.5 text-xs font-bold text-[#0F172A]">Audit OWASP &amp; Cabut Akses Dev</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
