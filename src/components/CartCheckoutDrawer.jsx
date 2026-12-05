import React, { useState, useEffect } from 'react';
import {
  X,
  Trash2,
  ShieldCheck,
  Lock,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  AlertCircle,
  FileSignature,
} from 'lucide-react';
import { ADD_ONS, PAYMENT_METHODS } from '../data/storefrontData';
import { formatRupiah, calculateOrderTotals } from '../utils/formatters';
import BrandLogo from './BrandLogo';

export default function CartCheckoutDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemoveCartItem,
  onToggleItemAddOn,
  onCompleteCheckout,
  onTrackOrder,
  onOpenPrivacy,
  onOpenNda,
  onGoToCatalog,
}) {
  const [formData, setFormData] = useState({
    clientName: '',
    email: '',
    whatsapp: '',
    domain: '',
    notes: '',
  });
  const [paymentMethodId, setPaymentMethodId] = useState('qris');
  const [consentPrivacy, setConsentPrivacy] = useState(false);
  const [consentNda, setConsentNda] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [receipt, setReceipt] = useState(null);

  // Reset receipt when opening with new items
  useEffect(() => {
    if (isOpen && cartItems.length > 0 && receipt) {
      setReceipt(null);
    }
  }, [isOpen, cartItems.length]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => {
    const addOnSum = (item.selectedAddOnIds || []).reduce((aSum, id) => {
      const found = ADD_ONS.find((a) => a.id === id);
      return aSum + (found ? found.price : 0);
    }, 0);
    return sum + item.pkg.price + addOnSum;
  }, 0);

  const { ppn, total } = calculateOrderTotals(subtotal);
  const isConsented = consentPrivacy && consentNda;
  const selectedPayment = PAYMENT_METHODS.find((m) => m.id === paymentMethodId) || PAYMENT_METHODS[0];

  const handleFillDemoBrief = () => {
    setFormData({
      clientName: 'Batik Sekar Arum UMKM',
      email: 'order@batiksekararum.id',
      whatsapp: '0812-8899-4455',
      domain: 'batiksekararum.id',
      notes: 'Butuh katalog motif batik tulis dengan checkout QRIS dan hitung ongkir JNE/J&T.',
    });
    setFormErrors({});
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.clientName.trim()) errors.clientName = 'Nama lengkap atau nama usaha wajib diisi.';
    if (!formData.email.trim() || !formData.email.includes('@'))
      errors.email = 'Masukkan alamat email bisnis yang valid.';
    if (!formData.whatsapp.trim() || formData.whatsapp.replace(/\D/g, '').length < 9)
      errors.whatsapp = 'Masukkan nomor WhatsApp aktif (minimal 9 digit).';
    if (!formData.domain.trim() || !formData.domain.includes('.'))
      errors.domain = 'Masukkan preferensi domain (contoh: tokosaya.id).';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    if (!validateForm()) return;
    if (!isConsented) return;

    const createdOrder = onCompleteCheckout({
      brief: formData,
      paymentMethod: selectedPayment,
      totals: { subtotal, ppn, total },
    });

    setReceipt(createdOrder);
    // Reset consent checkboxes for future orders
    setConsentPrivacy(false);
    setConsentNda(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang dan Checkout Aman"
    >
      <div className="flex h-full w-full max-w-2xl flex-col bg-white border-l border-[#E2E8F0]">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] text-[#5EEAD4]">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                {receipt ? 'Konfirmasi Invoice & Keamanan' : 'Keranjang & Checkout Aman'}
              </h2>
              <p className="font-mono-tabular text-[11px] font-medium text-[#0D9488]">
                TLS 1.3 ENCRYPTED • PCI-DSS GATEWAY • UU PDP
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel keranjang"
            className="rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#334155] transition-colors hover:border-[#0F172A] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {receipt ? (
            /* Invoice & Security Confirmation Receipt */
            <div className="space-y-6">
              <div className="rounded-xl border border-[#0D9488] bg-[#CCFBF1]/25 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D9488]" />
                  <div>
                    <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                      PEMBAYARAN TERVERIFIKASI (SIMULASI PCI-DSS)
                    </span>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0F172A]">
                      Pesanan Berhasil Dikonfirmasi
                    </h3>
                    <p className="mt-1 text-sm text-[#334155]">
                      Brief proyek dan persetujuan NDA Digital Anda telah dicatat. Tim KodingKu
                      Digital segera memulai tahap Analisis Brief.
                    </p>
                  </div>
                </div>
              </div>

              {/* Order ID & Summary */}
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5">
                  <BrandLogo variant="light" size="sm" />
                  <span className="font-mono-tabular rounded bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 text-[10px] font-bold text-[#334155]">
                    OFFICIAL INVOICE &amp; NDA RECEIPT
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-xs font-semibold text-[#64748B]">Order ID Resmi</span>
                    <div className="font-mono-tabular text-2xl font-extrabold text-[#0F172A]">
                      {receipt.orderId}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-[#64748B]">Total Dibayar</span>
                    <div className="font-mono-tabular text-xl font-extrabold text-[#0D9488]">
                      {formatRupiah(receipt.totalAmount)}
                    </div>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#64748B]">Klien / Usaha</dt>
                    <dd className="font-bold text-[#0F172A]">{receipt.clientName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B]">Domain Target</dt>
                    <dd className="font-mono-tabular font-bold text-[#0D9488]">{receipt.domain}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B]">Paket Dipesan</dt>
                    <dd className="font-semibold text-[#0F172A]">{receipt.packageName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B]">Metode Pembayaran</dt>
                    <dd className="font-semibold text-[#0F172A]">{receipt.paymentMethod}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B]">Waktu Transaksi</dt>
                    <dd className="font-mono-tabular text-xs text-[#334155]">{receipt.createdAt}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B]">Estimasi Selesai</dt>
                    <dd className="font-mono-tabular text-xs font-bold text-[#0F172A]">
                      {receipt.estimatedCompletion}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Encrypted Credential Vault Notice */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  <Lock className="h-4 w-4 text-[#0D9488]" />
                  <span>Notifikasi Credential Vault &amp; Kepatuhan</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                  Data kontak &amp; detail proyek Anda telah dienkripsi menggunakan standar{' '}
                  <span className="font-mono-tabular font-semibold text-[#0F172A]">AES-256</span>.
                  Persetujuan{' '}
                  <span className="font-semibold text-[#0F172A]">UU No. 27 Tahun 2022 (UU PDP)</span>{' '}
                  dan{' '}
                  <span className="font-semibold text-[#0F172A]">Digital NDA</span> tercatat
                  dengan stempel waktu digital ({receipt.vaultStatus}).
                </p>
              </div>

              <button
                type="button"
                onClick={() => onTrackOrder(receipt.orderId)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#C2410C] cursor-pointer"
              >
                <span>Pantau Progres Proyek Ini</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            /* Empty Cart State */
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">Keranjang Anda Masih Kosong</h3>
              <p className="mt-1.5 max-w-sm text-sm text-[#334155]">
                Pilih paket website atau aplikasi bisnis dengan harga transparan dari katalog kami
                untuk memulai pemesanan.
              </p>
              <button
                type="button"
                onClick={onGoToCatalog}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0D9488] cursor-pointer"
              >
                <span>Lihat Katalog Paket</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            /* Active 4-Step Checkout Form */
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-8" noValidate>
              {/* STEP 1: Ringkasan Pesanan & Add-on */}
              <div>
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                  <span className="font-mono-tabular text-xs font-bold text-[#0D9488]">
                    LANGKAH 01 / 04
                  </span>
                  <h3 className="text-sm font-extrabold text-[#0F172A]">
                    Ringkasan Pesanan &amp; Add-on
                  </h3>
                </div>

                <div className="mt-3.5 space-y-3">
                  {cartItems.map((item) => {
                    const selectedIds = item.selectedAddOnIds || [];
                    const addOnSum = selectedIds.reduce((sum, id) => {
                      const found = ADD_ONS.find((a) => a.id === id);
                      return sum + (found ? found.price : 0);
                    }, 0);
                    const itemTotal = item.pkg.price + addOnSum;

                    return (
                      <div
                        key={item.cartItemId}
                        className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="font-mono-tabular text-[10px] font-bold text-[#0D9488]">
                              {item.pkg.sku} • SLA {item.pkg.slaDays} Hari
                            </span>
                            <h4 className="text-sm font-extrabold text-[#0F172A]">
                              {item.pkg.name}
                            </h4>
                            <div className="font-mono-tabular mt-0.5 text-xs text-[#334155]">
                              Harga dasar: {formatRupiah(item.pkg.price)}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="font-mono-tabular text-sm font-extrabold text-[#0F172A]">
                              {formatRupiah(itemTotal)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveCartItem(item.cartItemId)}
                              aria-label={`Hapus ${item.pkg.name}`}
                              className="rounded border border-[#E2E8F0] bg-white p-1.5 text-[#64748B] transition-colors hover:border-[#EA580C] hover:text-[#EA580C] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Toggle add-ons directly in cart */}
                        <div className="mt-3 space-y-1.5 border-t border-[#E2E8F0] pt-2.5">
                          {ADD_ONS.map((addon) => {
                            const checked = selectedIds.includes(addon.id);
                            return (
                              <label
                                key={addon.id}
                                className="flex items-center justify-between gap-2 text-xs text-[#334155] cursor-pointer"
                              >
                                <span className="flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => onToggleItemAddOn(item.cartItemId, addon.id)}
                                    className="h-3.5 w-3.5 rounded border-[#CBD5E1] accent-[#0D9488]"
                                  />
                                  <span>{addon.shortLabel}</span>
                                </span>
                                <span className="font-mono-tabular font-semibold text-[#0D9488]">
                                  +{formatRupiah(addon.price)}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Subtotal + PPN (11%) = Total */}
                <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="flex items-center justify-between text-xs text-[#334155]">
                    <span>Subtotal Layanan &amp; Add-on</span>
                    <span className="font-mono-tabular font-semibold text-[#0F172A]">
                      {formatRupiah(subtotal)}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-xs text-[#334155]">
                    <span>PPN (11%)</span>
                    <span className="font-mono-tabular font-semibold text-[#0F172A]">
                      {formatRupiah(ppn)}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#E2E8F0] pt-2.5">
                    <span className="text-sm font-extrabold text-[#0F172A]">Total Pembayaran</span>
                    <span className="font-mono-tabular text-lg font-extrabold text-[#0F172A]">
                      {formatRupiah(total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* STEP 2: Formulir Kebutuhan Proyek (Project Brief) */}
              <div>
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                  <div>
                    <span className="font-mono-tabular text-xs font-bold text-[#0D9488]">
                      LANGKAH 02 / 04
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F172A]">
                      Formulir Kebutuhan Proyek (Project Brief)
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleFillDemoBrief}
                    className="inline-flex items-center gap-1 rounded border border-[#0D9488]/40 bg-[#CCFBF1]/40 px-2.5 py-1 text-[11px] font-bold text-[#0F172A] transition-colors hover:bg-[#CCFBF1] cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3 text-[#0D9488]" />
                    <span>Isi Contoh Demo</span>
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="brief-name"
                      className="block text-xs font-bold text-[#0F172A]"
                    >
                      Nama Lengkap / Nama Usaha <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      value={formData.clientName}
                      onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                      placeholder="Contoh: Toko Kopi Nusantara / Budi Santoso"
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
                    />
                    {formErrors.clientName && (
                      <p className="mt-1 text-[11px] font-medium text-[#EA580C]">
                        {formErrors.clientName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block text-xs font-bold text-[#0F172A]"
                    >
                      Email Bisnis <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="nama@bisnisanda.id"
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-[11px] font-medium text-[#EA580C]">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-wa"
                      className="block text-xs font-bold text-[#0F172A]"
                    >
                      Nomor WhatsApp <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="brief-wa"
                      type="tel"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="0812-3456-7890"
                      className="font-mono-tabular mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
                    />
                    {formErrors.whatsapp && (
                      <p className="mt-1 text-[11px] font-medium text-[#EA580C]">
                        {formErrors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="brief-domain"
                      className="block text-xs font-bold text-[#0F172A]"
                    >
                      Nama Domain yang Diinginkan <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="brief-domain"
                      type="text"
                      value={formData.domain}
                      onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                      placeholder="tokosaya.id"
                      className="font-mono-tabular mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
                    />
                    {formErrors.domain && (
                      <p className="mt-1 text-[11px] font-medium text-[#EA580C]">
                        {formErrors.domain}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="brief-notes"
                      className="block text-xs font-bold text-[#0F172A]"
                    >
                      Catatan Singkat Kebutuhan Fitur
                    </label>
                    <textarea
                      id="brief-notes"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Tuliskan warna brand, fitur prioritas, atau referensi singkat..."
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* STEP 3: Metode Pembayaran (Simulated PCI-DSS Gateway) */}
              <div>
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                  <div>
                    <span className="font-mono-tabular text-xs font-bold text-[#0D9488]">
                      LANGKAH 03 / 04
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F172A]">
                      Metode Pembayaran (Simulasi PCI-DSS Gateway)
                    </h3>
                  </div>
                  <CreditCard className="h-4 w-4 text-[#0D9488]" />
                </div>

                <div className="mt-3.5 space-y-2.5">
                  {PAYMENT_METHODS.map((method) => {
                    const selected = paymentMethodId === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#0D9488] bg-[#CCFBF1]/20'
                            : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={selected}
                            onChange={() => setPaymentMethodId(method.id)}
                            className="mt-1 h-4 w-4 accent-[#0D9488]"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-bold text-[#0F172A]">
                                {method.name}
                              </span>
                              <span className="font-mono-tabular rounded bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-semibold text-[#334155]">
                                {method.provider}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#334155]">{method.instructions}</p>
                          </div>
                        </div>

                        <span className="font-mono-tabular shrink-0 rounded bg-[#CCFBF1] px-2 py-0.5 text-[10px] font-bold text-[#0F172A]">
                          {method.badge}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* STEP 4: Mandatory Data Privacy & NDA Consent Checkboxes */}
              <div>
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                  <div>
                    <span className="font-mono-tabular text-xs font-bold text-[#0D9488]">
                      LANGKAH 04 / 04
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F172A]">
                      Persetujuan Privasi Data &amp; NDA Digital (Wajib)
                    </h3>
                  </div>
                  <FileSignature className="h-4 w-4 text-[#0D9488]" />
                </div>

                <div className="mt-3.5 space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <label className="flex items-start gap-3 text-xs leading-relaxed text-[#334155] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentPrivacy}
                      onChange={(e) => setConsentPrivacy(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#CBD5E1] accent-[#0D9488]"
                    />
                    <span>
                      Saya menyetujui pemrosesan data pribadi untuk keperluan pengerjaan proyek
                      sesuai{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="font-bold text-[#0D9488] underline hover:text-[#0F172A] cursor-pointer"
                      >
                        Kebijakan Privasi &amp; UU No. 27 Tahun 2022 (UU PDP)
                      </button>
                      .
                    </span>
                  </label>

                  <label className="flex items-start gap-3 text-xs leading-relaxed text-[#334155] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentNda}
                      onChange={(e) => setConsentNda(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#CBD5E1] accent-[#0D9488]"
                    />
                    <span>
                      Saya menyetujui ketentuan{' '}
                      <button
                        type="button"
                        onClick={onOpenNda}
                        className="font-bold text-[#0D9488] underline hover:text-[#0F172A] cursor-pointer"
                      >
                        Perjanjian Kerahasiaan (Digital NDA)
                      </button>{' '}
                      untuk perlindungan ide bisnis dan kredensial sistem.
                    </span>
                  </label>

                  {!isConsented && (
                    <div className="flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-[11px] font-medium text-[#64748B]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                      <span>
                        Centang kedua persetujuan kepatuhan di atas untuk mengaktifkan tombol
                        pembayaran.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Footer Action */}
        {!receipt && cartItems.length > 0 && (
          <div className="border-t border-[#E2E8F0] bg-white px-6 py-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-[#334155]">
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                <span>Diproses oleh {selectedPayment.provider}</span>
              </span>
              <span className="font-mono-tabular text-base font-extrabold text-[#0F172A]">
                {formatRupiah(total)}
              </span>
            </div>

            <button
              type="submit"
              form="checkout-form"
              disabled={!isConsented}
              className={`flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-bold transition-colors ${
                isConsented
                  ? 'bg-[#EA580C] text-white hover:bg-[#C2410C] cursor-pointer'
                  : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
              }`}
            >
              <Lock className="h-4 w-4" />
              <span>Konfirmasi &amp; Bayar Sekarang</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
