import { Link } from 'react-router-dom';
import { PRODUCTS } from '../../data/index.jsx';
import ProductCard from '../ui/ProductCard';
import './FeaturedProducts.css';

export default function FeaturedProducts() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="featured">
      <div className="container">
        <div className="featured__header">
          <div>
            <p className="featured__eyebrow">Drop 01 — FW25</p>
            <h2 className="featured__title">Featured Pieces</h2>
          </div>
          <Link to="/shop" className="featured__all">
            View All <span>→</span>
          </Link>
        </div>

        <div className="featured__grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
