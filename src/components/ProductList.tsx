import { useState } from "react";
import { products } from "../data";
import { formatPrice } from "../format";
import type { Category, Product } from "../types";
import ProductArt from "./ProductArt";

type Filter = "All" | Category;
const filters: Filter[] = ["All", "Protection", "Power", "Audio"];

export default function ProductList({ onAdd }: { onAdd: (product: Product) => void }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <section className="band" id="accessories">
      <div className="wrap">
        <div className="head">
          <h2>Accessories</h2>
          <div className="chips" role="group" aria-label="Filter accessories">
            {filters.map((f) => (
              <button key={f} className="filter" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </div>
        <ul className="products">
          {visible.map((p) => (
            <li key={p.id}>
              <div className="picture"><ProductArt picture={p.picture} /></div>
              <h3>{p.name}</h3>
              <p>{p.note}</p>
              <div className="row">
                <strong>{formatPrice(p.price)}</strong>
                <button className="small" onClick={() => onAdd(p)} aria-label={`Add ${p.name} to cart`}>Add</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
