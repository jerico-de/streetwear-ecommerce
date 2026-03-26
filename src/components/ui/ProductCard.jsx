import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart.jsx';
import { formatPrice } from '../../data/index.jsx';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!product.inStock) return;
    dispatch({
      type: 'ADD',
      item: {
        ...product,
        selectedSize: product.sizes[0],
        selectedColor: product.colors[0],
      },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card__img-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__img"
          loading="lazy"
        />
        {product.tag && (
          <span className={`product-card__tag tag--${product.tag.toLowerCase()}`}>
            {product.tag}
          </span>
        )}
        {!product.inStock && (
          <div className="product-card__sold-out">Sold Out</div>
        )}
        <button
          className={`product-card__quick-add ${added ? 'added' : ''}`}
          onClick={handleQuickAdd}
          disabled={!product.inStock}
        >
          {added ? '✓ Added' : 'Quick Add'}
        </button>
      </div>

      <div className="product-card__info">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__pricing">
          {product.originalPrice && (
            <span className="product-card__original">{formatPrice(product.originalPrice)}</span>
          )}
          <span className={`product-card__price ${product.originalPrice ? 'on-sale' : ''}`}>
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </Link>
  );
}
