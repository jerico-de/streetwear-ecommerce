import { Link } from 'react-router-dom';
import { DROPS } from '../data/index.jsx';
import './CollectionsPage.css';

export default function CollectionsPage() {
  return (
    <main className="drops-page">
      <div className="drops-hero">
        <div className="container">
          <p className="drops-hero__eyebrow">Archive</p>
          <h1 className="drops-hero__title">Drops</h1>
          <p className="drops-hero__sub">
            Every collection we've released, in order. Limited runs — most are gone.
          </p>
        </div>
      </div>

      <section className="drops-list container">
        {DROPS.map((drop, i) => (
          <div key={drop.id} className="drop-row">
            <div className="drop-row__index">{String(i + 1).padStart(2, '0')}</div>

            <div className="drop-row__img">
              <img src={drop.image} alt={drop.title} />
            </div>

            <div className="drop-row__info">
              <div className="drop-row__meta">
                <span className="drop-row__season">{drop.season}</span>
                <span className={`drop-row__status status--${drop.status}`}>
                  {drop.status === 'live' ? '● Live Now' : '○ Sold Out'}
                </span>
              </div>
              <h2 className="drop-row__title">{drop.title}</h2>
              <p className="drop-row__desc">{drop.description}</p>
              <div className="drop-row__footer">
                <span className="drop-row__date">{drop.date}</span>
                <span className="drop-row__count">{drop.itemCount} pieces</span>
              </div>
            </div>

            <div className="drop-row__action">
              {drop.status === 'live' ? (
                <Link to="/shop" className="drop-cta drop-cta--live">
                  Shop Drop <span>→</span>
                </Link>
              ) : (
                <span className="drop-cta drop-cta--dead">Sold Out</span>
              )}
            </div>
          </div>
        ))}
      </section>

      <div className="drops-notify container">
        <div className="drops-notify__inner">
          <h3>Get notified for the next drop.</h3>
          <p>We announce new collections via email first — no spam, one email per drop.</p>
          <div className="drops-notify__form">
            <input
              type="email"
              placeholder="your@email.com"
              className="drops-notify__input"
            />
            <button className="drops-notify__btn">Notify Me</button>
          </div>
        </div>
      </div>
    </main>
  );
}
