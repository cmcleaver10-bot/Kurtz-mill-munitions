export const STOCK_STATUS_OPTIONS = [
  {
    value: 'in_stock',
    label: 'In Stock',
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    dotClass: 'bg-emerald-400',
  },
  {
    value: 'low_stock',
    label: 'Low Stock',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    dotClass: 'bg-amber-400',
  },
  {
    value: 'out_of_stock',
    label: 'Out of Stock',
    badgeClass: 'bg-red-500/15 text-red-400 border-red-500/30',
    dotClass: 'bg-red-400',
  },
  {
    value: 'special_order',
    label: 'Special Order',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    dotClass: 'bg-sky-400',
  },
];

export const PRESET_COLORS = [
  { name: 'Black', hex: '#141414' },
  { name: 'OD Green', hex: '#556b2f' },
  { name: 'FDE', hex: '#c2b280' },
  { name: 'Coyote', hex: '#8a795d' },
  { name: 'Tungsten', hex: '#4f5459' },
  { name: 'Wolf Grey', hex: '#737980' },
  { name: 'Burnt Bronze', hex: '#8c583a' },
  { name: 'Stainless', hex: '#c4c7cc' },
  { name: 'White', hex: '#f3f4f6' },
  { name: 'Red', hex: '#b91c1c' },
  { name: 'Blue', hex: '#1d4ed8' },
  { name: 'Camo', hex: '#4b5320' },
];

export function getEffectiveStockStatus(product) {
  if (product?.stockStatus) {
    if (
      product.stockStatus === 'in_stock' &&
      typeof product.stockQuantity === 'number' &&
      product.stockQuantity === 0
    ) {
      return 'out_of_stock';
    }
    return product.stockStatus;
  }
  if (typeof product?.stockQuantity === 'number') {
    if (product.stockQuantity <= 0) return 'out_of_stock';
    if (product.stockQuantity <= 3) return 'low_stock';
    return 'in_stock';
  }
  return null;
}

export function getStockMeta(status) {
  return (
    STOCK_STATUS_OPTIONS.find((opt) => opt.value === status) ||
    STOCK_STATUS_OPTIONS[0]
  );
}

export function normalizeColors(colors) {
  if (!Array.isArray(colors)) return [];
  return colors
    .filter((c) => c && typeof c.name === 'string' && c.name.trim())
    .map((c) => ({
      name: c.name.trim(),
      hex: typeof c.hex === 'string' && c.hex.trim() ? c.hex.trim() : '#818a5e',
      inStock: c.inStock !== false,
    }));
}
