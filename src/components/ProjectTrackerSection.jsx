import React, { useState, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { formatRupiah } from '../utils/formatters';

export default function ProjectTrackerSection({
  orders,
  activeOrderId,
  onSelectOrderId,
  onOpenArtifactPreview,
}) {
  const [searchInput, setSearchInput] = useState(activeOrderId || '#KKD-2026-8841');
  const [notFoundError, setNotFoundError] = useState('');

  useEffect(() => {
    if (activeOrderId) {
      setSearchInput(activeOrderId);
      setNotFoundError('');
    }
  }, [activeOrderId]);

  const currentOrder = orders[activeOrderId] || orders['#KKD-2026-8841'];
  const orderIds = Object.keys(orders);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    let normalized = searchInput.trim().toUpperCase();
    if (normalized && !normalized.startsWith('#')) {
      normalized = `#${normalized}`;
    }

    if (orders[normalized]) {
      setNotFoundError('');
      onSelectOrderId(normalized);
    } else {
      setNotFoundError(
        `Order ID "${normalized || '-'}" tidak ditemukan. Pilih salah satu preset demo atau buat pesanan baru melalui Keranjang.`
      );
    }
  };

  return (
    <section id="lacak" className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tabular inline-block rounded bg-[#CCFBF1] px-2.5 py-1 text-xs font-bold text-[#0F172A]">
              REAL-TIME CLIENT CRM TRACKER
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Lacak Progres Proyek &amp; Status Keamanan
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#334155] sm:text-base">
              Masukkan Order ID untuk memantau 4 tahap pengerjaan dari penguncian NDA di Vault AES-256
              hingga audit kerentanan OWASP Top 10.
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleTrackSubmit} className="w-full lg:w-auto">
            <label htmlFor="order-tracker-input" className="sr-only">
              Masukkan Order ID
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1 lg:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  id="order-tracker-input"
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="#KKD-2026-8841"
                  className="font-mono-tabular w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-9 pr-3 text-sm font-semibold text-[#0F172A] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0D9488] cursor-pointer"
              >
                Lacak
              </button>
            </div>

            {/* Clickable Demo Presets */}
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-medium text-[#64748B]">Preset Demo:</span>
              {orderIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSearchInput(id);
                    setNotFoundError('');
                    onSelectOrderId(id);
                  }}
                  className={`font-mono-tabular rounded border px-2 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                    activeOrderId === id
                      ? 'border-[#0D9488] bg-[#CCFBF1] text-[#0F172A]'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#0D9488]'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
          </form>
        </div>

        {notFoundError && (
          <div className="mt-6 flex items-center gap-2.5 rounded-lg border border-[#EA580C]/40 bg-[#FFF7ED] px-4 py-3 text-sm font-medium text-[#9A3412]">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#EA580C]" />
            <span>{notFoundError}</span>
          </div>
        )}

        {/* Tracker Main Card */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Metadata Summary */}
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <span className="text-xs font-semibold text-[#64748B]">ID Pesanan</span>
                <div className="font-mono-tabular text-xl font-extrabold text-[#0F172A]">
                  {currentOrder.orderId}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#CCFBF1] px-2.5 py-1 font-mono-tabular text-[11px] font-bold text-[#0F172A]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
                TERVERIFIKASI
              </span>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Klien / Usaha</dt>
                <dd className="font-bold text-[#0F172A]">{currentOrder.clientName}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Paket Layanan</dt>
                <dd className="font-semibold text-[#0F172A]">{currentOrder.packageName}</dd>
                {currentOrder.addOns && currentOrder.addOns.length > 0 && (
                  <dd className="mt-1 flex flex-wrap gap-1">
                    {currentOrder.addOns.map((ao, idx) => (
                      <span
                        key={idx}
                        className="rounded border border-[#E2E8F0] bg-white px-2 py-0.5 text-[11px] font-medium text-[#334155]"
                      >
                        + {ao}
                      </span>
                    ))}
                  </dd>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">Domain Target</dt>
                  <dd className="font-mono-tabular text-xs font-bold text-[#0D9488]">
                    {currentOrder.domain}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">Total Transaksi</dt>
                  <dd className="font-mono-tabular text-xs font-bold text-[#0F172A]">
                    {formatRupiah(currentOrder.totalAmount)}
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">Tanggal Masuk</dt>
                  <dd className="font-mono-tabular text-xs text-[#334155]">
                    {currentOrder.createdAt}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">Target Serah Terima</dt>
                  <dd className="font-mono-tabular text-xs font-semibold text-[#0F172A]">
                    {currentOrder.estimatedCompletion}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Vault Security Notice */}
            <div className="mt-5 rounded-lg border border-[#0D9488]/30 bg-white p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                <Lock className="h-4 w-4 text-[#0D9488]" />
                <span>Status Keamanan Vault</span>
              </div>
              <p className="font-mono-tabular mt-1 text-[11px] font-medium text-[#0D9488]">
                {currentOrder.vaultStatus}
              </p>
            </div>
          </div>

          {/* Right 4-Stage Milestone Timeline */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
              <h3 className="text-base font-extrabold text-[#0F172A]">
                Linimasa Pengerjaan 4 Tahap (Live Milestone)
              </h3>
              <span className="font-mono-tabular text-xs font-semibold text-[#334155]">
                Pembayaran: {currentOrder.paymentMethod}
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {currentOrder.milestones.map((m) => {
                const isDone = m.status === 'Selesai';
                const isRunning = m.status.startsWith('Sedang Berjalan');
                const isWaiting = m.status === 'Menunggu';

                return (
                  <div
                    key={m.step}
                    className={`rounded-xl border p-4 transition-colors ${
                      isRunning
                        ? 'border-[#0D9488] bg-[#CCFBF1]/15'
                        : isDone
                        ? 'border-[#E2E8F0] bg-[#F8FAFC]'
                        : 'border-[#E2E8F0] bg-white opacity-85'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono-tabular text-xs font-bold ${
                            isDone
                              ? 'border-[#0D9488] bg-[#0D9488] text-white'
                              : isRunning
                              ? 'border-[#EA580C] bg-[#FFF7ED] text-[#EA580C]'
                              : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#64748B]'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : isRunning ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Clock className="h-4 w-4" />
                          )}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono-tabular text-xs font-bold text-[#64748B]">
                              TAHAP 0{m.step}
                            </span>
                            <span
                              className={`font-mono-tabular rounded px-2 py-0.5 text-[11px] font-bold ${
                                isDone
                                  ? 'bg-[#CCFBF1] text-[#0F172A]'
                                  : isRunning
                                  ? 'bg-[#FFEDD5] text-[#C2410C]'
                                  : 'bg-[#F1F5F9] text-[#64748B]'
                              }`}
                            >
                              {m.status}
                            </span>
                          </div>
                          <h4 className="mt-1 text-base font-bold text-[#0F172A]">{m.title}</h4>
                          <p className="mt-1 text-sm text-[#334155]">{m.detail}</p>

                          {/* Interactive Artifact Button for Stage 2 & 3 so there are zero dead links */}
                          {(m.artifactType === 'figma' || m.artifactType === 'staging') && !isWaiting && (
                            <button
                              type="button"
                              onClick={() => onOpenArtifactPreview(currentOrder, m)}
                              className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-bold text-[#0F172A] transition-colors hover:border-[#0D9488] hover:text-[#0D9488] cursor-pointer"
                            >
                              <span>
                                {m.artifactType === 'figma'
                                  ? 'Buka Preview Wireframe Figma'
                                  : `Inspeksi Staging (${currentOrder.stagingUrl})`}
                              </span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <span className="font-mono-tabular text-xs font-medium text-[#64748B]">
                          {m.timestamp}
                        </span>
                      </div>
                    </div>

                    {/* Progress bar for running or completed */}
                    {(isRunning || isDone) && (
                      <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isDone ? 'bg-[#0D9488]' : 'bg-[#EA580C]'
                          }`}
                          style={{ width: `${m.progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
