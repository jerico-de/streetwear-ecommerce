import { useState } from 'react';
import { LOOKBOOK } from '../data/index.jsx';
import './LookbookPage.css';

export default function LookbookPage() {
  const [active, setActive] = useState(0);

  return (
    <main className="lookbook-page">
      {/* Hero — big active image */}
      <div className="lb-hero">
        <div className="lb-hero__img-wrap">
          <img
            key={active}
            src={LOOKBOOK[active].image}
            alt={LOOKBOOK[active].caption}
            className="lb-hero__img"
          />
          <div className="lb-hero__overlay" />
        </div>
        <div className="lb-hero__label">
          <p className="lb-hero__season">FW25 — NOCTURNE</p>
          <h1 className="lb-hero__caption">{LOOKBOOK[active].caption}</h1>
          <p className="lb-hero__credit">{LOOKBOOK[active].sub}</p>
        </div>
        <div className="lb-hero__counter">
          <span>{String(active + 1).padStart(2, '0')}</span>
          <span className="lb-hero__counter-sep" />
          <span>{String(LOOKBOOK.length).padStart(2, '0')}</span>
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="lb-strip">
        <div className="container">
          <div className="lb-strip__inner">
            {LOOKBOOK.map((item, i) => (
              <button
                key={item.id}
                className={`lb-thumb ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <img src={item.image} alt={item.caption} />
                <div className="lb-thumb__hover" />
                <span className="lb-thumb__num">{String(i + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Caption grid */}
      <section className="lb-grid container">
        <div className="lb-grid__header">
          <p className="lb-grid__eyebrow">Summer 2025</p>
          <h2 className="lb-grid__title">Full Shoot</h2>
        </div>
        <div className="lb-grid__photos">
          {LOOKBOOK.map((item, i) => (
            <div
              key={item.id}
              className={`lb-photo ${i === 0 || i === 3 ? 'lb-photo--wide' : ''}`}
              onClick={() => setActive(i)}
            >
              <img src={item.image} alt={item.caption} />
              <div className="lb-photo__info">
                <span className="lb-photo__idx">{String(i + 1).padStart(2, '0')}</span>
                <p className="lb-photo__cap">{item.caption.split('— ')[1]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer strip */}
      <div className="lb-footer container">
        <p className="lb-footer__credit">
          Photography — FW25 Concrete Ritual<br />
          All garments by NOCTURNE, Manila Philippines
        </p>
      </div>
    </main>
  );
}
