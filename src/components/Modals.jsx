import React, { useState } from 'react';
import {
  X,
  Check,
  Clock,
  ShieldCheck,
  FileText,
  FileSignature,
  MessageSquare,
  CheckCircle2,
  ShoppingCart,
  ExternalLink,
} from 'lucide-react';
import {
  ADD_ONS,
  PRIVACY_POLICY_SECTIONS,
  DIGITAL_NDA_SECTIONS,
} from '../data/storefrontData';
import { formatRupiah } from '../utils/formatters';
import ArchitecturalWireframe from './ArchitecturalWireframe';

function ModalWrapper({ title, subtitle, badge, onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <div>
            {badge && (
              <span className="font-mono-tabular inline-block rounded bg-[#CCFBF1] px-2 py-0.5 text-[10px] font-bold text-[#0F172A]">
                {badge}
              </span>
            )}
            <h3 className="mt-1 text-lg font-extrabold text-[#0F172A]">{title}</h3>
            {subtitle && <p className="text-xs text-[#334155]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#334155] transition-colors hover:border-[#0F172A] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

export function PrivacyPolicyModal({ onClose }) {
  return (
    <ModalWrapper
      badge="UU NO. 27 TAHUN 2022 • KEPATUHAN HUKUM"
      title="Kebijakan Privasi Pelanggan (UU PDP)"
      subtitle="Standar pemrosesan, enkripsi, dan hak subjek data pribadi di KodingKu Digital."
      onClose={onClose}
    >
      <div className="space-y-4">
        {PRIVACY_POLICY_SECTIONS.map((sec) => (
          <div key={sec.title} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
              <FileText className="h-4 w-4 text-[#0D9488]" />
              <span>{sec.title}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#334155]">{sec.content}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-end border-t border-[#E2E8F0] pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0D9488] cursor-pointer"
        >
          Saya Mengerti
        </button>
      </div>
    </ModalWrapper>
  );
}

export function DigitalNdaModal({ onClose }) {
  return (
    <ModalWrapper
      badge="PERJANJIAN KERAHASIAAN OTOMATIS • DIGITAL NDA"
      title="Standar Perjanjian Kerahasiaan (Digital NDA)"
      subtitle="Perlindungan hukum atas ide bisnis, source code, dan kredensial server pelanggan."
      onClose={onClose}
    >
      <div className="space-y-4">
        {DIGITAL_NDA_SECTIONS.map((sec) => (
          <div key={sec.clause} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
              <FileSignature className="h-4 w-4 text-[#0D9488]" />
              <span>{sec.clause}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#334155]">{sec.content}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-end border-t border-[#E2E8F0] pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0D9488] cursor-pointer"
        >
          Tutup Dokumen NDA
        </button>
      </div>
    </ModalWrapper>
  );
}

export function ConsultationModal({ onClose, onNotify }) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [topic, setTopic] = useState('Company Profile & Katalog Pro');
  const [slot, setSlot] = useState('Besok, 10:00 WIB');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim()) return;
    setSubmitted(true);
    onNotify(`Jadwal konsultasi gratis untuk ${name} berhasil dicatat.`);
  };

  return (
    <ModalWrapper
      badge="LAYANAN PRA-PEMESANAN • BIAYA RP 0"
      title="Konsultasi Arsitektur & Paket Bisnis (Rp 0)"
      subtitle="Diskusi 15 menit bersama tim Product Engineer untuk menentukan paket paling efisien."
      onClose={onClose}
    >
      {submitted ? (
        <div className="rounded-xl border border-[#0D9488] bg-[#CCFBF1]/25 p-5 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#0D9488]" />
          <h4 className="mt-3 text-lg font-extrabold text-[#0F172A]">
            Sesi Konsultasi Terjadwal!
          </h4>
          <p className="mt-1.5 text-sm text-[#334155]">
            Kami telah mencatat permintaan atas nama{' '}
            <span className="font-bold text-[#0F172A]">{name}</span> untuk topik{' '}
            <span className="font-bold text-[#0F172A]">{topic}</span> pada slot{' '}
            <span className="font-mono-tabular font-bold text-[#0D9488]">{slot}</span>. Tim kami
            akan menghubungi WhatsApp <span className="font-mono-tabular">{whatsapp}</span>.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-5 rounded-lg bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0D9488] cursor-pointer"
          >
            Selesai
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="consult-name" className="block text-xs font-bold text-[#0F172A]">
              Nama Lengkap / Usaha
            </label>
            <input
              id="consult-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Rina Wijaya — Catering Sehat"
              className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="consult-wa" className="block text-xs font-bold text-[#0F172A]">
              Nomor WhatsApp Aktif
            </label>
            <input
              id="consult-wa"
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="0812-3456-7890"
              className="font-mono-tabular mt-1 w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="consult-topic" className="block text-xs font-bold text-[#0F172A]">
                Paket yang Diminati
              </label>
              <select
                id="consult-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
              >
                <option>Landing Page Konversi UMKM</option>
                <option>Company Profile &amp; Katalog Pro</option>
                <option>Web E-Commerce Otomatis</option>
                <option>Aplikasi Mobile Android Kasir &amp; UMKM</option>
              </select>
            </div>

            <div>
              <label htmlFor="consult-slot" className="block text-xs font-bold text-[#0F172A]">
                Pilih Jadwal Diskusi
              </label>
              <select
                id="consult-slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
              >
                <option>Besok, 10:00 WIB</option>
                <option>Besok, 14:00 WIB</option>
                <option>Lusa, 11:00 WIB</option>
                <option>Lusa, 16:00 WIB</option>
              </select>
            </div>
          </div>

          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs text-[#334155]">
            <ShieldCheck className="mr-1.5 inline h-4 w-4 text-[#0D9488]" />
            Ide bisnis yang Anda ceritakan dalam sesi konsultasi dilindungi kebijakan kerahasiaan UU PDP.
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[#E2E8F0] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-bold text-[#334155] hover:border-[#0F172A] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C2410C] cursor-pointer"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Booking Konsultasi (Rp 0)</span>
            </button>
          </div>
        </form>
      )}
    </ModalWrapper>
  );
}

export function PackageDetailModal({ pkg, initialAddOnIds, onClose, onAddToCart }) {
  const [selectedAddOnIds, setSelectedAddOnIds] = useState(initialAddOnIds || []);

  if (!pkg) return null;

  const toggleAddOn = (id) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addOnSum = selectedAddOnIds.reduce((sum, id) => {
    const found = ADD_ONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const extraDays = selectedAddOnIds.reduce((sum, id) => {
    const found = ADD_ONS.find((a) => a.id === id);
    return sum + (found ? found.extraSlaDays : 0);
  }, 0);

  return (
    <ModalWrapper
      badge={`${pkg.sku} • ${pkg.category.toUpperCase()}`}
      title={pkg.name}
      subtitle={`Cocok untuk: ${pkg.idealFor}`}
      onClose={onClose}
    >
      <div className="space-y-5">
        <ArchitecturalWireframe type={pkg.wireframeType} domain="preview-klien.id" />

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
            <Clock className="h-4 w-4 text-[#0D9488]" />
            <span className="font-mono-tabular">
              Estimasi SLA: {pkg.slaDays + extraDays} Hari Kerja
            </span>
          </div>
          <div className="font-mono-tabular text-xl font-extrabold text-[#0F172A]">
            {formatRupiah(pkg.price + addOnSum)}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-[#E2E8F0] p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Fitur Termasuk
            </h4>
            <ul className="mt-2.5 space-y-2">
              {pkg.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#334155]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#E2E8F0] p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Hasil Serah Terima (Deliverables)
            </h4>
            <ul className="mt-2.5 space-y-2">
              {pkg.deliverables.map((d, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#334155]">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
            Kustomisasi Add-On
          </h4>
          <div className="mt-2.5 space-y-2">
            {ADD_ONS.map((addon) => (
              <label
                key={addon.id}
                className="flex items-start justify-between gap-3 rounded border border-[#E2E8F0] bg-white px-3 py-2 cursor-pointer"
              >
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={selectedAddOnIds.includes(addon.id)}
                    onChange={() => toggleAddOn(addon.id)}
                    className="mt-0.5 h-4 w-4 accent-[#0D9488]"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">{addon.label}</div>
                    <div className="text-[11px] text-[#64748B]">{addon.description}</div>
                  </div>
                </div>
                <span className="font-mono-tabular shrink-0 text-xs font-bold text-[#0D9488]">
                  +{formatRupiah(addon.price)}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-2.5 border-t border-[#E2E8F0] pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-bold text-[#334155] hover:border-[#0F172A] cursor-pointer"
        >
          Tutup
        </button>
        <button
          type="button"
          onClick={() => {
            onAddToCart(pkg, selectedAddOnIds);
            onClose();
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C2410C] cursor-pointer"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>Tambah ke Keranjang ({formatRupiah(pkg.price + addOnSum)})</span>
        </button>
      </div>
    </ModalWrapper>
  );
}

export function ArtifactPreviewModal({ artifactData, onClose }) {
  if (!artifactData) return null;
  const { order, milestone } = artifactData;

  return (
    <ModalWrapper
      badge={`ARTIFAK PROYEK ${order.orderId}`}
      title={
        milestone.artifactType === 'figma'
          ? order.figmaPreviewTitle || `Wireframe Responsif ${order.domain}`
          : `Staging Server Aktif — ${order.stagingUrl}`
      }
      subtitle={`Tahap ${milestone.step}: ${milestone.title} (${milestone.status})`}
      onClose={onClose}
    >
      <div className="space-y-4">
        <ArchitecturalWireframe
          type={order.packageName.includes('Mobile') ? 'mobile' : 'ecommerce'}
          domain={order.stagingUrl || order.domain}
        />

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#334155]">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#0F172A]">Status Lingkungan Pratinjau</span>
            <span className="font-mono-tabular inline-flex items-center gap-1 font-bold text-[#0D9488]">
              <ExternalLink className="h-3.5 w-3.5" />
              PROTECTED PREVIEW
            </span>
          </div>
          <p className="mt-1.5 leading-relaxed">{milestone.detail}</p>
        </div>
      </div>

      <div className="mt-5 flex justify-end border-t border-[#E2E8F0] pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0D9488] cursor-pointer"
        >
          Kembali ke Lacak Proyek
        </button>
      </div>
    </ModalWrapper>
  );
}
