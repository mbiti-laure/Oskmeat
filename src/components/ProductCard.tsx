import React, { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className={`product-card ${product.outOfStock ? 'out-of-stock' : ''}`}>
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.popular && (
          <span className="product-badge badge badge-yellow">Populaire</span>
        )}
        {product.outOfStock && (
          <span className="product-badge badge badge-red">Épuisé</span>
        )}
        <button
          className="quick-view-btn"
          onClick={handleAdd}
          disabled={product.outOfStock}
        >
          Vue rapide
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-footer">
          <span className="product-price price-current">
            {product.price}€/{product.unit}
          </span>
          <button
            className={`add-btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
            disabled={product.outOfStock}
          >
            {added ? <Check size={16} /> : <ShoppingCart size={16} />}
            {added ? 'Ajouté' : 'Ajouter'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
