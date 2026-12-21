import { useEffect, useState } from "react";

/**
 * useState kabi ishlaydi, lekin qiymatni brauzer xotirasida (localStorage) saqlaydi.
 * Sahifa yangilansa ham savat va tanlangan dizayn yo'qolmaydi.
 */
export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial;
    } catch {
      return initial; // xotira yopiq bo'lsa, oddiy boshlang'ich qiymat
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* saqlab bo'lmasa, sayt baribir ishlayveradi */
    }
  }, [key, value]);

  return [value, setValue] as const;
}
