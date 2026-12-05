/**
 * Format integer amount in Indonesian Rupiah.
 * @param {number} amount
 * @returns {string}
 */
export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Generate a realistic KodingKu Digital Order ID.
 * @returns {string}
 */
export function generateOrderId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `#KKD-2026-${randomDigits}`;
}

/**
 * Compute PPN (11%) and grand total from subtotal.
 * @param {number} subtotal
 */
export function calculateOrderTotals(subtotal) {
  const ppn = Math.round(subtotal * 0.11);
  return {
    subtotal,
    ppn,
    total: subtotal + ppn,
  };
}
