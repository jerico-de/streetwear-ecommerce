import { Link } from 'react-router-dom';
import { BRAND } from '../../data/index.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <img
          src="https://scontent.fmnl13-1.fna.fbcdn.net/v/t39.30808-6/653922145_1245780427678056_9110250253614855009_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_ohc=dakhhIAqdOMQ7kNvwHW70iY&_nc_oc=AdpFZwnyS9CrwVpQL3NX28ytF8ump7tpMVx58pFXq_P4pKtQqvQtDJV_DTuBdFRvgiI&_nc_zt=23&_nc_ht=scontent.fmnl13-1.fna&_nc_gid=XsOZZvr09GbXTgQJSbniBA&_nc_ss=7a30f&oh=00_Afw83kU-UGurUYZj5dgF0-4ypEAomGmhLxe_6UQmVZwGmQ&oe=69CA8E88"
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
