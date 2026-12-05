import React, { useState, useCallback } from 'react';
import { CheckCircle2, X, ShoppingBag } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CatalogSection from './components/CatalogSection';
import SecuritySection from './components/SecuritySection';
import ProjectTrackerSection from './components/ProjectTrackerSection';
import Footer from './components/Footer';
import CartCheckoutDrawer from './components/CartCheckoutDrawer';
import {
  PrivacyPolicyModal,
  DigitalNdaModal,
  ConsultationModal,
  PackageDetailModal,
  ArtifactPreviewModal,
} from './components/Modals';
import BrandKitModal from './components/BrandKitModal';
import { ADD_ONS, INITIAL_ORDERS } from './data/storefrontData';
import { generateOrderId } from './utils/formatters';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [activeOrderId, setActiveOrderId] = useState('#KKD-2026-8841');

  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isNdaOpen, setIsNdaOpen] = useState(false);
  const [isBrandKitOpen, setIsBrandKitOpen] = useState(false);
  const [detailModalState, setDetailModalState] = useState(null); // { pkg, initialAddOnIds }
  const [artifactModalData, setArtifactModalData] = useState(null);

  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, showCartBtn = false) => {
    const toastId = Date.now();
    setToast({ message, showCartBtn, id: toastId });
    setTimeout(() => {
      setToast((current) => (current && current.id === toastId ? null : current));
    }, 4000);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAddToCart = (pkg, selectedAddOnIds = []) => {
    const newItem = {
      cartItemId: `${pkg.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      pkg,
      selectedAddOnIds: [...selectedAddOnIds],
    };
    setCartItems((prev) => [...prev, newItem]);
    showToast(`"${pkg.name}" ditambahkan ke keranjang.`, true);
  };

  const handleRemoveCartItem = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleToggleItemAddOn = (cartItemId, addOnId) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.cartItemId !== cartItemId) return item;
        const exists = item.selectedAddOnIds.includes(addOnId);
        return {
          ...item,
          selectedAddOnIds: exists
            ? item.selectedAddOnIds.filter((id) => id !== addOnId)
            : [...item.selectedAddOnIds, addOnId],
        };
      })
    );
  };

  const handleCompleteCheckout = ({ brief, paymentMethod, totals }) => {
    let newId = generateOrderId();
    while (orders[newId]) {
      newId = generateOrderId();
    }

    const primaryPkg = cartItems[0]?.pkg;
    const packageSummary =
      cartItems.length > 1
        ? `${primaryPkg.name} (+${cartItems.length - 1} paket lainnya)`
        : primaryPkg.name;

    const addOnLabels = Array.from(
      new Set(
        cartItems.flatMap((item) =>
          item.selectedAddOnIds
            .map((id) => ADD_ONS.find((a) => a.id === id)?.shortLabel)
            .filter(Boolean)
        )
      )
    );

    const maxSlaDays = Math.max(
      ...cartItems.map((item) => {
        const extra = item.selectedAddOnIds.reduce((sum, id) => {
          const found = ADD_ONS.find((a) => a.id === id);
          return sum + (found ? found.extraSlaDays : 0);
        }, 0);
        return item.pkg.slaDays + extra;
      })
    );

    const now = new Date();
    const completionDate = new Date(now.getTime() + maxSlaDays * 24 * 60 * 60 * 1000);
    const formatDateId = (d) =>
      d.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

    const newOrder = {
      orderId: newId,
      clientName: brief.clientName.trim(),
      email: brief.email.trim(),
      whatsapp: brief.whatsapp.trim(),
      domain: brief.domain.trim().toLowerCase(),
      packageName: packageSummary,
      addOns: addOnLabels,
      paymentMethod: paymentMethod.name,
      totalAmount: totals.total,
      createdAt: `${formatDateId(now)}, ${now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      })} WIB`,
      estimatedCompletion: formatDateId(completionDate),
      vaultStatus: `AES-256 Vault Locked • NDA #${newId.replace('#KKD-2026-', 'NDA-')} Signed`,
      stagingUrl: `staging.${brief.domain.trim().toLowerCase()}`,
      figmaPreviewTitle: `Wireframe Awal ${brief.clientName.trim()}`,
      milestones: [
        {
          step: 1,
          title: 'Analisis Brief & Penguncian NDA',
          status: 'Selesai',
          progress: 100,
          timestamp: 'Baru Saja • Terverifikasi',
          detail: `Brief proyek (${brief.notes ? brief.notes.slice(0, 75) : 'spesifikasi standar'}) & NDA dikunci di Vault AES-256.`,
          artifactType: 'vault',
        },
        {
          step: 2,
          title: 'Desain UI/UX & Wireframe Responsif',
          status: 'Sedang Berjalan (35%)',
          progress: 35,
          timestamp: 'Dalam Antrean Prioritas',
          detail: 'Tim desainer menyusun struktur tata letak responsif dan komponen antarmuka.',
          artifactType: 'figma',
        },
        {
          step: 3,
          title: 'Pengembangan Sistem & Integrasi API',
          status: 'Menunggu',
          progress: 0,
          timestamp: `Estimasi +${Math.max(1, Math.floor(maxSlaDays / 2))} Hari Kerja`,
          detail: 'Menunggu persetujuan wireframe sebelum provisioning server staging.',
          artifactType: 'staging',
        },
        {
          step: 4,
          title: 'Audit Keamanan OWASP Top 10 & Serah Terima',
          status: 'Menunggu',
          progress: 0,
          timestamp: `Target ${formatDateId(completionDate)}`,
          detail: 'Pengujian SQLi/XSS, aktivasi SSL/TLS, dan penyerahan penuh kredensial.',
          artifactType: 'audit',
        },
      ],
    };

    setOrders((prev) => ({ ...prev, [newId]: newOrder }));
    setActiveOrderId(newId);
    setCartItems([]);
    showToast(`Pesanan ${newId} berhasil dibuat & diamankan di Vault AES-256.`);

    return newOrder;
  };

  const handleTrackFromReceipt = (orderId) => {
    setActiveOrderId(orderId);
    setIsCartOpen(false);
    setTimeout(() => {
      scrollToSection('lacak');
    }, 100);
  };

  const handleSimulateTracker = () => {
    setActiveOrderId('#KKD-2026-8841');
    scrollToSection('lacak');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenConsult={() => setIsConsultOpen(true)}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenBrandKit={() => setIsBrandKitOpen(true)}
        onNavigateSection={scrollToSection}
      />

      <main className="flex-1">
        <HeroSection
          onScrollToCatalog={() => scrollToSection('katalog')}
          onSimulateTracker={handleSimulateTracker}
          onQuickAddPackage={(pkg, addOnIds) => {
            handleAddToCart(pkg, addOnIds);
            setIsCartOpen(true);
          }}
        />

        <CatalogSection
          onAddToCart={handleAddToCart}
          onOpenPackageDetail={(pkg, initialAddOnIds) =>
            setDetailModalState({ pkg, initialAddOnIds })
          }
        />

        <SecuritySection
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
          onOpenNda={() => setIsNdaOpen(true)}
        />

        <ProjectTrackerSection
          orders={orders}
          activeOrderId={activeOrderId}
          onSelectOrderId={setActiveOrderId}
          onOpenArtifactPreview={(order, milestone) =>
            setArtifactModalData({ order, milestone })
          }
        />
      </main>

      <Footer
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenNda={() => setIsNdaOpen(true)}
        onOpenConsult={() => setIsConsultOpen(true)}
        onOpenBrandKit={() => setIsBrandKitOpen(true)}
        onNavigateSection={scrollToSection}
        onNotify={(msg) => showToast(msg)}
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartCheckoutDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveCartItem={handleRemoveCartItem}
        onToggleItemAddOn={handleToggleItemAddOn}
        onCompleteCheckout={handleCompleteCheckout}
        onTrackOrder={handleTrackFromReceipt}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenNda={() => setIsNdaOpen(true)}
        onGoToCatalog={() => {
          setIsCartOpen(false);
          scrollToSection('katalog');
        }}
      />

      {/* Modals */}
      {isPrivacyOpen && <PrivacyPolicyModal onClose={() => setIsPrivacyOpen(false)} />}
      {isNdaOpen && <DigitalNdaModal onClose={() => setIsNdaOpen(false)} />}
      {isConsultOpen && (
        <ConsultationModal
          onClose={() => setIsConsultOpen(false)}
          onNotify={(msg) => showToast(msg)}
        />
      )}
      {detailModalState && (
        <PackageDetailModal
          pkg={detailModalState.pkg}
          initialAddOnIds={detailModalState.initialAddOnIds}
          onClose={() => setDetailModalState(null)}
          onAddToCart={handleAddToCart}
        />
      )}
      {artifactModalData && (
        <ArtifactPreviewModal
          artifactData={artifactModalData}
          onClose={() => setArtifactModalData(null)}
        />
      )}
      {isBrandKitOpen && (
        <BrandKitModal
          onClose={() => setIsBrandKitOpen(false)}
          onNotify={(msg) => showToast(msg)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-[#0D9488] bg-[#0F172A] px-4 py-3 text-white shadow-lg"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#5EEAD4]" />
          <div className="flex-1 text-xs font-medium leading-snug">{toast.message}</div>
          {toast.showCartBtn && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setIsCartOpen(true);
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded bg-[#EA580C] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#C2410C] cursor-pointer"
            >
              <ShoppingBag className="h-3 w-3" />
              <span>Checkout</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Tutup notifikasi"
            className="text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
