import { useState } from "react";
import CartDialog from "./components/CartDialog";
import ProductList from "./components/ProductList";
import WrapStudio from "./components/WrapStudio";
import { models, palettes, patterns, services } from "./data";
import type { CartItem, WrapDesign } from "./types";
import { useStoredState } from "./useStoredState";

const firstDesign: WrapDesign = { modelId: "standard", patternId: "ikat", paletteId: "cobalt" };

export default function App() {
  const [design, setDesign] = useStoredState<WrapDesign>("mwu-design", firstDesign);
  const [cart, setCart] = useStoredState<CartItem[]>("mwu-cart", []);
  const [cartOpen, setCartOpen] = useState(false);
  const [message, setMessage] = useState("");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  /** Mahsulot savatda bo'lsa sonini oshiradi, bo'lmasa yangi qator qo'shadi. */
  function addToCart(item: Omit<CartItem, "quantity">) {
    setCart((current) =>
      current.some((line) => line.id === item.id)
        ? current.map((line) => (line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line))
        : [...current, { id: item.id, name: item.name, price: item.price, quantity: 1 }],
    );
    setMessage(`${item.name} added to cart`);
  }

  function addWrap() {
    const model = models.find((m) => m.id === design.modelId) ?? models[0];
    const pattern = patterns.find((p) => p.id === design.patternId) ?? patterns[0];
    const palette = palettes.find((p) => p.id === design.paletteId) ?? palettes[0];
    addToCart({
      id: `wrap-${model.id}-${pattern.id}-${palette.id}`,
      name: `${palette.name} ${pattern.name} wrap, ${model.name}`,
      price: model.price,
    });
  }

  /** Soni 0 ga tushsa, qator savatdan o'chadi. */
  function changeQuantity(id: string, quantity: number) {
    setCart((current) => current.map((line) => (line.id === id ? { ...line, quantity } : line)).filter((line) => line.quantity > 0));
  }

  return (
    <>
      <header>
        <div className="wrap bar">
          <a className="logo" href="#design">MobileWrapUz</a>
          <nav aria-label="Main">
            <a href="#accessories">Accessories</a>
            <a href="#services">Services</a>
          </nav>
          <button className="cart-button" onClick={() => setCartOpen(true)}>Cart ({count})</button>
        </div>
      </header>

      <main>
        <WrapStudio design={design} onChange={setDesign} onAdd={addWrap} />
        <ProductList onAdd={addToCart} />
        <section className="band services" id="services">
          <div className="wrap">
            <h2>Service at the counter</h2>
            <ul>
              {services.map((s) => (
                <li key={s.name}><h3>{s.name}</h3><strong>{s.time}</strong><p>{s.text}</p></li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <strong className="logo">MobileWrapUz</strong>
          <p>Portfolio demo by Asilbek Nurmamatov, based on the phone shop he ran in 2023–2026. Built with React and TypeScript, with AI assistance. Products, prices and times are samples; orders are not sent.</p>
        </div>
      </footer>

      <p className="toast" role="status" key={message + count}>{message}</p>
      <CartDialog open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onQuantity={changeQuantity} onClear={() => setCart([])} />
    </>
  );
}
