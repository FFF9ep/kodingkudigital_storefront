import React, { useState } from 'react';
import { X, Download, Image as ImageIcon, FileCode2, CheckCircle2 } from 'lucide-react';
import BrandLogo, { buildBrandLogoSvg } from './BrandLogo';

export interface BrandKitModalProps {
  onClose: () => void;
  onNotify?: (message: string) => void;
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Renders the 1080x1080 Instagram avatar onto an HTML5 Canvas and triggers PNG download.
 */
function renderInstagramAvatarPng(): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const size = 1080;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Canvas 2D context tidak tersedia.'));
      return;
    }

    // 1. Crisp Deep Slate Navy background (#0F172A)
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, size, size);

    // 2. Subtle Swiss-Grid architectural lines
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.06)';
    ctx.lineWidth = 2;
    const step = 90;
    for (let x = step; x < size; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    for (let y = step; y < size; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }

    // 3. Subtle inner architectural border
    ctx.strokeStyle = 'rgba(13, 148, 136, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, size - 112, size - 112);

    // 4. Modular Code Monogram scaled cleanly around center
    // Original 40x40 viewBox scaled 9x = 360x360 centered horizontally, slightly above midpoint
    const scale = 9;
    const iconSize = 40 * scale; // 360
    const originX = (size - iconSize) / 2;
    const originY = 210;

    ctx.save();
    ctx.translate(originX, originY);
    ctx.scale(scale, scale);

    // Left architectural bracket (<) in Off-White (#F8FAFC)
    ctx.strokeStyle = '#F8FAFC';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    ctx.beginPath();
    ctx.moveTo(17.5, 10);
    ctx.lineTo(8.5, 20);
    ctx.lineTo(17.5, 30);
    ctx.stroke();

    // Right architectural bracket (>) in Deep Teal (#0D9488)
    ctx.strokeStyle = '#0D9488';
    ctx.beginPath();
    ctx.moveTo(22.5, 10);
    ctx.lineTo(31.5, 20);
    ctx.lineTo(22.5, 30);
    ctx.stroke();

    // Centered Burnt Orange square node (#EA580C)
    ctx.fillStyle = '#EA580C';
    ctx.beginPath();
    ctx.roundRect(16.5, 16.5, 7, 7, 1);
    ctx.fill();
    ctx.restore();

    // 5. Typography lockup: "KodingKu"
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '800 84px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KodingKu', size / 2, 650);

    // 6. Monospace "DIGITAL" pill badge (#CCFBF1 background, #0D9488 text)
    const pillW = 240;
    const pillH = 56;
    const pillX = (size - pillW) / 2;
    const pillY = 720;
    ctx.fillStyle = '#CCFBF1';
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 12);
    ctx.fill();

    ctx.fillStyle = '#0D9488';
    ctx.font = '700 30px "JetBrains Mono", Consolas, monospace';
    ctx.fillText('DIGITAL', size / 2, pillY + pillH / 2 + 2);

    // 7. Subtle footer tag for Instagram & Slide decks
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 24px "JetBrains Mono", Consolas, monospace';
    ctx.fillText('@kodingku.digital', size / 2, 875);

    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Gagal mengekspor canvas ke PNG.'));
      }
    }, 'image/png');
  });
}

export default function BrandKitModal({ onClose, onNotify }: BrandKitModalProps) {
  const [svgVariant, setSvgVariant] = useState<'light' | 'dark'>('light');
  const [downloadedTag, setDownloadedTag] = useState<string | null>(null);
  const [isExportingPng, setIsExportingPng] = useState(false);

  const handleDownloadSvg = () => {
    const svgContent = buildBrandLogoSvg(svgVariant);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    triggerBlobDownload(blob, 'kodingku-digital-logo.svg');
    setDownloadedTag('svg');
    onNotify?.('Aset vector kodingku-digital-logo.svg berhasil diunduh.');
    setTimeout(() => setDownloadedTag(null), 2500);
  };

  const handleDownloadPng = async () => {
    setIsExportingPng(true);
    try {
      const pngBlob = await renderInstagramAvatarPng();
      triggerBlobDownload(pngBlob, 'kodingku-ig-avatar.png');
      setDownloadedTag('png');
      onNotify?.('Avatar Instagram 1080×1080 (kodingku-ig-avatar.png) berhasil diunduh.');
      setTimeout(() => setDownloadedTag(null), 2500);
    } finally {
      setIsExportingPng(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Brand Kit dan Unduh Aset Logo KodingKu Digital"
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <div>
            <span className="font-mono-tabular inline-block rounded bg-[#CCFBF1] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0D9488]">
              MODULAR CODE MONOGRAM • BRAND SYSTEM
            </span>
            <h3 className="mt-1 text-lg font-extrabold text-[#0F172A]">
              Brand Kit &amp; Unduh Aset Logo Resmi
            </h3>
            <p className="text-xs text-[#334155]">
              Unduh logo vector SVG dan avatar profil 1080×1080 PNG untuk website, Instagram, dan
              slide presentasi demo.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal Brand Kit"
            className="rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#334155] transition-colors hover:border-[#0F172A] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* 3 Live Previews */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Preview 1 & 2: Horizontal Light & Dark */}
            <div className="space-y-4 md:col-span-7">
              {/* Preview 1: Light Background (#FFFFFF) */}
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-tabular text-[11px] font-bold text-[#64748B]">
                    01 • LOGO HORIZONTAL (LIGHT #FFFFFF)
                  </span>
                  <button
                    type="button"
                    onClick={() => setSvgVariant('light')}
                    className={`font-mono-tabular rounded px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                      svgVariant === 'light'
                        ? 'bg-[#0F172A] text-white'
                        : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]'
                    }`}
                  >
                    {svgVariant === 'light' ? 'Aktif untuk SVG' : 'Pilih Light'}
                  </button>
                </div>
                <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-white px-4">
                  <BrandLogo variant="light" size="lg" />
                </div>
              </div>

              {/* Preview 2: Dark Background (#0F172A) */}
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-tabular text-[11px] font-bold text-[#64748B]">
                    02 • LOGO HORIZONTAL (DARK #0F172A)
                  </span>
                  <button
                    type="button"
                    onClick={() => setSvgVariant('dark')}
                    className={`font-mono-tabular rounded px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                      svgVariant === 'dark'
                        ? 'bg-[#0D9488] text-white'
                        : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]'
                    }`}
                  >
                    {svgVariant === 'dark' ? 'Aktif untuk SVG' : 'Pilih Dark'}
                  </button>
                </div>
                <div className="flex h-24 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0F172A] px-4">
                  <BrandLogo variant="dark" size="lg" />
                </div>
              </div>
            </div>

            {/* Preview 3: Square Avatar 1:1 for Instagram */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 md:col-span-5">
              <div>
                <span className="font-mono-tabular text-[11px] font-bold text-[#64748B]">
                  03 • AVATAR INSTAGRAM (1:1 • 1080×1080)
                </span>
                <p className="mt-1 text-xs text-[#334155]">
                  Dioptimalkan untuk foto profil <span className="font-mono-tabular font-semibold">@kodingku.digital</span> &amp; slide presentasi.
                </p>
              </div>

              <div className="my-4 flex items-center justify-center">
                <div className="relative flex aspect-square w-full max-w-[210px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#0D9488]/40 bg-[#0F172A] p-4 shadow-xs">
                  {/* Swiss grid lines */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-15"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
                      backgroundSize: '26px 26px',
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <BrandLogo variant="dark" size="lg" iconOnly className="scale-125" />
                    <span
                      className="mt-4 text-lg font-extrabold leading-none text-[#F8FAFC]"
                      style={{ letterSpacing: '-0.03em' }}
                    >
                      KodingKu
                    </span>
                    <span className="font-mono-tabular mt-1.5 rounded bg-[#CCFBF1] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#0D9488]">
                      DIGITAL
                    </span>
                    <span className="font-mono-tabular mt-3 text-[9px] font-semibold text-[#94A3B8]">
                      @kodingku.digital
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-[11px] text-[#334155]">
                <span>Palet Resmi</span>
                <div className="flex items-center gap-1.5">
                  <span className="h-3.5 w-3.5 rounded border border-[#CBD5E1] bg-[#F8FAFC]" title="#F8FAFC" />
                  <span className="h-3.5 w-3.5 rounded bg-[#0F172A]" title="#0F172A" />
                  <span className="h-3.5 w-3.5 rounded bg-[#0D9488]" title="#0D9488" />
                  <span className="h-3.5 w-3.5 rounded bg-[#EA580C]" title="#EA580C" />
                </div>
              </div>
            </div>
          </div>

          {/* Download Action Buttons */}
          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0F172A] bg-white px-4 py-3 text-xs font-bold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] cursor-pointer"
            >
              {downloadedTag === 'svg' ? (
                <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
              ) : (
                <FileCode2 className="h-4 w-4 text-[#0D9488]" />
              )}
              <span>Unduh Logo Vector (.SVG)</span>
              <Download className="h-3.5 w-3.5 text-[#64748B]" />
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={isExportingPng}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#C2410C] cursor-pointer disabled:opacity-60"
            >
              {downloadedTag === 'png' ? (
                <CheckCircle2 className="h-4 w-4 text-white" />
              ) : (
                <ImageIcon className="h-4 w-4 text-white" />
              )}
              <span>
                {isExportingPng
                  ? 'Merender Canvas 1080×1080...'
                  : 'Unduh Avatar Instagram 1080×1080 (.PNG)'}
              </span>
              <Download className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
