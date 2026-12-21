// Loyihadagi barcha asosiy ma'lumot turlari shu yerda.

export type PatternId = "ikat" | "waves" | "terrazzo" | "grid" | "plain";

export interface PhoneModel {
  id: string;
  name: string;
  width: number; // chizmadagi kenglik
  height: number; // chizmadagi balandlik
  cameras: 2 | 3;
  price: number; // so'mda
}

export interface Palette {
  id: string;
  name: string;
  base: string;
  first: string;
  second: string;
}

export interface WrapDesign {
  modelId: string;
  patternId: PatternId;
  paletteId: string;
}

export type Category = "Protection" | "Power" | "Audio";
export type Picture = "case" | "glass" | "charger" | "cable" | "powerbank" | "earbuds";

export interface Product {
  id: string;
  name: string;
  note: string;
  price: number;
  category: Category;
  picture: Picture;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}
