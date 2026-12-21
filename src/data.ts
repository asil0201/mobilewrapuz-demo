import type { Palette, PatternId, PhoneModel, Product } from "./types";

// Narxlar va mahsulotlar namuna. Haqiqiy do'kon uchun shu faylni o'zgartirish kifoya.

export const models: PhoneModel[] = [
  { id: "compact", name: "Compact, 6.1 in", width: 188, height: 388, cameras: 2, price: 90000 },
  { id: "standard", name: "Standard, 6.5 in", width: 200, height: 416, cameras: 3, price: 100000 },
  { id: "large", name: "Large, 6.8 in", width: 212, height: 440, cameras: 3, price: 110000 },
];

export const patterns: { id: PatternId; name: string }[] = [
  { id: "ikat", name: "Ikat" },
  { id: "waves", name: "Waves" },
  { id: "terrazzo", name: "Terrazzo" },
  { id: "grid", name: "Grid" },
  { id: "plain", name: "Plain" },
];

export const palettes: Palette[] = [
  { id: "cobalt", name: "Cobalt", base: "#1f3fe0", first: "#ffffff", second: "#ff6a4d" },
  { id: "pomegranate", name: "Pomegranate", base: "#c4203f", first: "#ffd9c7", second: "#3b0a1c" },
  { id: "pistachio", name: "Pistachio", base: "#b9d48b", first: "#23492f", second: "#fff6dc" },
  { id: "graphite", name: "Graphite", base: "#26262b", first: "#8d8f99", second: "#ffc82e" },
];

export const products: Product[] = [
  { id: "case", name: "Clear shock case", note: "Raised edges around the camera", price: 85000, category: "Protection", picture: "case" },
  { id: "glass", name: "Tempered glass", note: "Fitted in the shop at no charge", price: 45000, category: "Protection", picture: "glass" },
  { id: "charger", name: "33 W wall charger", note: "USB-C, European plug", price: 160000, category: "Power", picture: "charger" },
  { id: "cable", name: "Braided USB-C cable", note: "1.5 m, charge and data", price: 55000, category: "Power", picture: "cable" },
  { id: "powerbank", name: "10,000 mAh power bank", note: "Charges two devices at once", price: 230000, category: "Power", picture: "powerbank" },
  { id: "earbuds", name: "Wireless earbuds", note: "Charging case included", price: 290000, category: "Audio", picture: "earbuds" },
];

export const services = [
  { name: "Wrap fitting", time: "20 min", text: "Cut to your phone, fitted at the counter and removed without marks." },
  { name: "Computer repair", time: "1 to 3 days", text: "We find the cause first and agree the price before any work starts." },
  { name: "Software and drivers", time: "Same day", text: "Drivers chosen for your exact hardware, not a universal pack." },
  { name: "Printer cartridges", time: "30 min", text: "Refill, clean and test print while you wait." },
];
