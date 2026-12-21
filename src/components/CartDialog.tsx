import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatPrice } from "../format";
import type { CartItem } from "../types";

interface Props {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onQuantity: (id: string, quantity: number) => void;
  onClear: () => void;
}

export default function CartDialog({ open, items, onClose, onQuantity, onClear }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [sent, setSent] = useState(false);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // React holatini brauzerning <dialog> elementi bilan bog'laymiz.
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      setSent(false);
      element.showModal();
    }
    if (!open && element.open) element.close();
  }, [open]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault(); // bu demo: buyurtma hech qayerga yuborilmaydi
    onClear();
    setSent(true);
  }

  return (
    <dialog ref={dialog} onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()} aria-labelledby="cart-title">
      <div className="cart">
        <div className="head">
          <h2 id="cart-title">Your cart</h2>
          <button className="filter" onClick={onClose}>Close</button>
        </div>

        {sent ? (
          <p role="status"><strong>Demo checkout complete.</strong> This is a portfolio site, so no order was sent and nothing was charged.</p>
        ) : items.length === 0 ? (
          <p>Your cart is empty. Design a wrap or add an accessory.</p>
        ) : (
          <>
            <ul className="lines">
              {items.map((item) => (
                <li key={item.id}>
                  <div><strong>{item.name}</strong><br />{formatPrice(item.price * item.quantity)}</div>
                  <div className="quantity">
                    <button onClick={() => onQuantity(item.id, item.quantity - 1)} aria-label={`Remove one ${item.name}`}>−</button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button onClick={() => onQuantity(item.id, item.quantity + 1)} aria-label={`Add one ${item.name}`}>+</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="row total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
            <form onSubmit={handleSubmit}>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" autoComplete="name" required />
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" pattern="[+0-9 ()\-]{7,20}" title="Use digits, spaces and +" required />
              <button className="primary">Place demo order</button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
