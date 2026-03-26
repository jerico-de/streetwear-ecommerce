import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/index.jsx';
import ProductCard from '../components/ui/ProductCard';
import './ShopPage.css';

export default function ShopPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialCat = params.get('category') || 'All';

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setActiveCategory(p.get('category') || 'All');
  }, [location.search]);

  const filtered = PRODUCTS
    .filter((p) => activeCategory === 'All' || p.category === activeCategory)
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <main className="shop-page">
      <div className="shop-page__hero">
        <div className="container">
          <p className="shop-page__eyebrow">FW25 Collection</p>
          <h1 className="shop-page__title">Shop All</h1>
        </div>
      </div>

      <div className="container">
        <div className="shop-page__toolbar">
          {/* Category Filters */}
          <div className="shop-page__filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort + Count */}
          <div className="shop-page__sort-row">
            <span className="shop-page__count">{filtered.length} items</span>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </div>
        </div>

        <div className="shop-page__grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="shop-page__empty">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>
    </main>
  );
}
