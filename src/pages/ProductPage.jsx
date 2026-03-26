import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, formatPrice } from '../data/index.jsx';
import { useCart } from '../hooks/useCart.jsx';
import ProductCard from '../components/ui/ProductCard';
import './ProductPage.css';

export default function ProductPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === Number(id));
  const { dispatch } = useCart();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');

  if (!product) {
    return (
      <main className="product-page not-found">
        <div className="container">
          <h1>Product not found.</h1>
          <Link to="/shop">← Back to Shop</Link>
        </div>
      </main>
    );
  }

  const related = PRODUCTS
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) { setError('Please select a size.'); return; }
    if (!selectedColor) { setError('Please select a color.'); return; }
    setError('');
    dispatch({
      type: 'ADD',
      item: { ...product, selectedSize, selectedColor },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="product-page">
      <div className="container">
        <nav className="product-page__breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-page__layout">
          {/* Gallery */}
          <div className="product-gallery">
            <div className="product-gallery__main">
              <img
                src={product.images[activeImg] || product.image}
                alt={product.name}
              />
              {product.tag && (
                <span className={`product-gallery__tag tag--${product.tag.toLowerCase()}`}>
                  {product.tag}
                </span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="product-gallery__thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    className={`thumb ${activeImg === i ? 'active' : ''}`}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-info">
            <p className="product-info__category">{product.category}</p>
            <h1 className="product-info__name">{product.name}</h1>

            <div className="product-info__pricing">
              {product.originalPrice && (
                <span className="product-info__original">{formatPrice(product.originalPrice)}</span>
              )}
              <span className={`product-info__price ${product.originalPrice ? 'on-sale' : ''}`}>
                {formatPrice(product.price)}
              </span>
            </div>

            <div className="product-info__divider" />

            <p className="product-info__desc">{product.description}</p>

            {/* Color */}
            <div className="product-info__option">
              <p className="option-label">
                Color {selectedColor && <span>— {selectedColor}</span>}
              </p>
              <div className="option-list">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    className={`option-pill ${selectedColor === c ? 'active' : ''}`}
                    onClick={() => setSelectedColor(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="product-info__option">
              <p className="option-label">
                Size {selectedSize && <span>— {selectedSize}</span>}
              </p>
              <div className="option-list">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`option-size ${selectedSize === s ? 'active' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="product-info__error">{error}</p>}

            <button
              className={`product-info__atc ${added ? 'added' : ''} ${!product.inStock ? 'disabled' : ''}`}
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              {!product.inStock
                ? 'Sold Out'
                : added
                ? '✓ Added to Cart'
                : 'Add to Cart'}
            </button>

            <div className="product-info__meta">
              <p>SKU: NCT-{String(product.id).padStart(4, '0')}</p>
              <p>Category: {product.category}</p>
              <p>Status: {product.inStock ? 'In Stock' : 'Out of Stock'}</p>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="product-page__related">
            <h2 className="product-page__related-title">You May Also Like</h2>
            <div className="product-page__related-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
