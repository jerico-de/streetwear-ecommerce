import { Link } from 'react-router-dom';
import { BRAND } from '../../data/index.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <img
          src="../assets/hero.png"
          alt="Hero"
          className="hero__img"
        />
        <div className="hero__overlay" />
      </div>

      <div className="hero__content">
        <div className="hero__eyebrow">FW25 Collection — Manila</div>
        <h1 className="hero__title">
          <span>{BRAND.name.slice(0, 3)}</span>
          <span>{BRAND.name.slice(3)}</span>
        </h1>
        <p className="hero__sub">{BRAND.description}</p>
        <div className="hero__actions">
          <Link to="/shop" className="hero__btn hero__btn--primary">
            Shop Now
          </Link>
          <Link to="/lookbook" className="hero__btn hero__btn--ghost">
            View Lookbook
          </Link>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
