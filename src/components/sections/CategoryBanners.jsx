import { Link } from 'react-router-dom';
import './CategoryBanners.css';

const BANNERS = [
  {
    label: 'Outerwear',
    image: 'https://mn-la.com/cdn/shop/files/1_27_d617d379-6ce9-4028-8bdc-e39c87b08594.jpg?v=1769608404&width=713',
    path: '/shop?category=Outerwear',
  },
  {
    label: 'Tops',
    image: 'https://mn-la.com/cdn/shop/files/4_9_beb53d8e-3d58-483c-925f-e81ad579d4b7.jpg?v=1739375071&width=713',
    path: '/shop?category=Tops',
  },
  {
    label: 'Bottoms',
    image: 'https://mn-la.com/cdn/shop/files/2_15_0ee10857-c0ba-4006-aafb-11dc6c621c4f.jpg?v=1769689959&width=713',
    path: '/shop?category=Bottoms',
  },
];

export default function CategoryBanners() {
  return (
    <section className="cat-banners">
      <div className="container">
        <div className="cat-banners__grid">
          {BANNERS.map((b) => (
            <Link to={b.path} key={b.label} className="cat-banner">
              <div className="cat-banner__img-wrap">
                <img src={b.image} alt={b.label} className="cat-banner__img" />
                <div className="cat-banner__overlay" />
              </div>
              <div className="cat-banner__label">
                <span>{b.label}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
