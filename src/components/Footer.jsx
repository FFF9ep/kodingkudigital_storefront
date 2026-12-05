import React, { useState } from 'react';
import { ShieldCheck, Lock, CreditCard, Copy, Check, MessageSquare, FileText, FileSignature, Download } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer({
  onOpenPrivacy,
  onOpenNda,
  onOpenConsult,
  onOpenBrandKit,
  onNavigateSection,
  onNotify,
}) {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopyChannel = (key, value, label) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    onNotify(`${label} (${value}) disalin ke clipboard.`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Summary & Security Badges */}
          <div className="lg:col-span-5">
            <BrandLogo variant="dark" size="md" />

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
              Platform layanan digital terstandarisasi untuk UMKM, startup tahap awal, dan kreator
              Indonesia. Harga transparan, garansi SLA jelas, dan perlindungan data sesuai UU PDP.
            </p>

            {/* Security Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="font-mono-tabular inline-flex items-center gap-1.5 rounded-md border border-[#334155] bg-[#1E293B] px-2.5 py-1 text-[11px] font-semibold text-[#CCFBF1]">
                <Lock className="h-3 w-3 text-[#0D9488]" />
                SSL Secured
              </span>
              <span className="font-mono-tabular inline-flex items-center gap-1.5 rounded-md border border-[#334155] bg-[#1E293B] px-2.5 py-1 text-[11px] font-semibold text-[#CCFBF1]">
                <ShieldCheck className="h-3 w-3 text-[#0D9488]" />
                UU PDP Compliant
              </span>
              <span className="font-mono-tabular inline-flex items-center gap-1.5 rounded-md border border-[#334155] bg-[#1E293B] px-2.5 py-1 text-[11px] font-semibold text-[#CCFBF1]">
                <CreditCard className="h-3 w-3 text-[#0D9488]" />
                PCI-DSS Partner
              </span>
            </div>
          </div>

          {/* Navigation & Legal Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              Navigasi &amp; Kepatuhan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('katalog')}
                  className="text-[#CBD5E1] transition-colors hover:text-[#5EEAD4] cursor-pointer"
                >
                  Katalog Paket Layanan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('keamanan')}
                  className="text-[#CBD5E1] transition-colors hover:text-[#5EEAD4] cursor-pointer"
                >
                  Arsitektur Keamanan Data
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('lacak')}
                  className="text-[#CBD5E1] transition-colors hover:text-[#5EEAD4] cursor-pointer"
                >
                  Lacak Progres Proyek
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="inline-flex items-center gap-1.5 text-[#CBD5E1] transition-colors hover:text-[#5EEAD4] cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>Kebijakan Privasi (UU PDP)</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenNda}
                  className="inline-flex items-center gap-1.5 text-[#CBD5E1] transition-colors hover:text-[#5EEAD4] cursor-pointer"
                >
                  <FileSignature className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>Standar NDA Digital</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBrandKit}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#5EEAD4] transition-colors hover:text-white cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh Aset Logo</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Social Commerce & Kanal Resmi */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                Social Commerce &amp; Kanal Resmi
              </h3>
              <span className="font-mono-tabular rounded bg-[#1E293B] px-2 py-0.5 text-[10px] text-[#5EEAD4]">
                Siap Kustomisasi
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {[
                {
                  key: 'ig',
                  platform: 'Instagram',
                  handle: '@kodingku.digital',
                  copyVal: '@kodingku.digital',
                },
                {
                  key: 'tt',
                  platform: 'TikTok',
                  handle: '@kodingku.digital',
                  copyVal: '@kodingku.digital',
                },
                {
                  key: 'wa',
                  platform: 'WhatsApp Business',
                  handle: '+62 812-0000-0000',
                  copyVal: '+62 812-0000-0000',
                },
              ].map((channel) => (
                <div
                  key={channel.key}
                  className="flex items-center justify-between rounded-lg border border-[#334155] bg-[#1E293B]/60 px-3.5 py-2.5"
                >
                  <div>
                    <div className="text-[11px] font-medium text-[#94A3B8]">{channel.platform}</div>
                    <div className="font-mono-tabular text-xs font-bold text-white">
                      {channel.handle}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyChannel(channel.key, channel.copyVal, channel.platform)
                    }
                    className="inline-flex items-center gap-1 rounded border border-[#334155] bg-[#0F172A] px-2.5 py-1 text-[11px] font-semibold text-[#CBD5E1] transition-colors hover:border-[#0D9488] hover:text-white cursor-pointer"
                  >
                    {copiedKey === channel.key ? (
                      <>
                        <Check className="h-3 w-3 text-[#5EEAD4]" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={onOpenConsult}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0F766E] cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Jadwalkan Konsultasi Gratis (Rp 0)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#1E293B] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>
            © 2026 KodingKu Digital. Seluruh hak cipta dilindungi. Kepatuhan data mengacu pada UU
            No. 27 Tahun 2022 (UU PDP).
          </p>
          <p className="font-mono-tabular text-[11px] text-[#64748B]">
            BUILD v2.6 • AES-256 VAULT • DEMO UJIAN AKHIR
          </p>
        </div>
      </div>
    </footer>
  );
}
