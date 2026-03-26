import { Link } from 'react-router-dom';
import { BRAND, NAV_LINKS } from '../../data/index.jsx';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__brand">
          <h2 className="footer__logo">{BRAND.name}</h2>
          <p className="footer__tagline">{BRAND.tagline}</p>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>Navigate</h4>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.path}><Link to={l.path}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h4>Info</h4>
            <ul>
              <li><a href="#">Sizing Guide</a></li>
              <li><a href="#">Shipping & Returns</a></li>
              <li><a href="#">Care Instructions</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Connect</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">TikTok</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom container">
        <p className="footer__copy">© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
        <p className="footer__location">Manila, Philippines</p>
      </div>
    </footer>
  );
}
