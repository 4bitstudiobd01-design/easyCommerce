import type { InventoryStock } from '@/features/inventory/api/inventoryApi';

export interface StockSignal {
  key: string;
  title: string;
  sku?: string;
  available: number;
  reorderPoint: number;
  isOut: boolean;
}

const available = (s: InventoryStock): number => s.availableQuantity ?? s.quantityOnHand - s.quantityReserved;

/**
 * Stock rows are per warehouse. Collapse them per product/SKU so one product
 * held in two warehouses is counted once, using its combined availability.
 */
export const collectStockSignals = (stocks: InventoryStock[]): StockSignal[] => {
  const byKey = new Map<string, StockSignal>();
  for (const s of stocks) {
    const key = `${s.productId}:${s.sku ?? ''}`;
    const existing = byKey.get(key);
    if (existing) {
      existing.available += available(s);
      existing.reorderPoint = Math.max(existing.reorderPoint, s.reorderPoint);
    } else {
      byKey.set(key, {
        key,
        title: s.productTitle || s.sku || 'Untitled product',
        sku: s.sku,
        available: available(s),
        reorderPoint: s.reorderPoint,
        isOut: false,
      });
    }
  }
  return Array.from(byKey.values())
    .map(signal => ({ ...signal, isOut: signal.available <= 0 }))
    .filter(signal => signal.isOut || signal.available <= signal.reorderPoint)
    .sort((a, b) => a.available - b.available);
};
