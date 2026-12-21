/** 90000 -> "90 000 soʻm" */
export function formatPrice(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0soʻm";
}
