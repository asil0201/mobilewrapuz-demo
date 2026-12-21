import { models, palettes, patterns } from "../data";
import { formatPrice } from "../format";
import type { WrapDesign } from "../types";
import PhoneArt from "./PhoneArt";

interface Props {
  design: WrapDesign;
  onChange: (design: WrapDesign) => void;
  onAdd: () => void;
}

/** Birinchi ekran: foydalanuvchi telefon, naqsh va rang tanlaydi, rasm darhol o'zgaradi. */
export default function WrapStudio({ design, onChange, onAdd }: Props) {
  const model = models.find((m) => m.id === design.modelId) ?? models[0];
  const palette = palettes.find((p) => p.id === design.paletteId) ?? palettes[0];

  return (
    <section className="hero" id="design">
      <div className="wrap hero-grid">
        <PhoneArt model={model} pattern={design.patternId} palette={palette} />

        <div>
          <h1>Design a wrap for your phone</h1>
          <p className="lead">Choose the size, pattern and colour. We cut it and fit it in our Tashkent shop.</p>

          <fieldset>
            <legend>Phone size</legend>
            <div className="chips">
              {models.map((m) => (
                <label key={m.id} className="chip">
                  <input type="radio" name="model" id={`model-${m.id}`} checked={m.id === model.id} onChange={() => onChange({ ...design, modelId: m.id })} />
                  <span>{m.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Pattern</legend>
            <div className="chips">
              {patterns.map((p) => (
                <label key={p.id} className="chip">
                  <input type="radio" name="pattern" id={`pattern-${p.id}`} checked={p.id === design.patternId} onChange={() => onChange({ ...design, patternId: p.id })} />
                  <span>{p.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Colour: {palette.name}</legend>
            <div className="chips">
              {palettes.map((p) => (
                <label key={p.id} className="swatch" title={p.name}>
                  <input type="radio" name="palette" id={`palette-${p.id}`} aria-label={p.name} checked={p.id === palette.id} onChange={() => onChange({ ...design, paletteId: p.id })} />
                  <span style={{ background: `linear-gradient(135deg, ${p.base} 55%, ${p.first} 55% 78%, ${p.second} 78%)` }} />
                </label>
              ))}
            </div>
          </fieldset>

          <div className="buy">
            <strong>{formatPrice(model.price)}</strong>
            <button className="primary" onClick={onAdd}>Add wrap to cart</button>
          </div>
        </div>
      </div>
    </section>
  );
}
