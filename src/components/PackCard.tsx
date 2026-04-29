import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Pack } from '../types';
import './PackCard.css';

interface PackCardProps {
  pack: Pack;
  onOrder?: () => void;
}

const PackCard: React.FC<PackCardProps> = ({ pack, onOrder }) => {
  const navigate = useNavigate();

  const handleAction = () => {
    if (pack.id === 'pack-fete') {
      navigate('/evenements');
    } else if (pack.id === 'menu-weekend') {
      navigate('/packs');
    } else if (onOrder) {
      onOrder();
    } else {
      navigate('/panier');
    }
  };

  return (
    <div className="pack-card card">
      <div className="pack-header">
        <span className={`badge badge-${pack.tagColor}`}>{pack.tag}</span>
        <h2 className="pack-title">{pack.name}</h2>
      </div>
      <div className="pack-body">
        <p className="pack-subtitle">{pack.subtitle}</p>
        <ul className="pack-items">
          {pack.items.map((item, i) => (
            <li key={i}>
              <span className="pack-dot">•</span>
              {item}
            </li>
          ))}
        </ul>
        <div className="pack-price-row">
          {pack.originalPrice && (
            <span className="price-original">{pack.originalPrice}€</span>
          )}
          <span className="price-current">{pack.price}€</span>
          {pack.discount && (
            <span className="discount-badge">-{pack.discount}%</span>
          )}
          {pack.badge && !pack.discount && (
            <span className="pack-badge-text">{pack.badge}</span>
          )}
        </div>
        <button className="btn-primary" onClick={handleAction}>
          {pack.id === 'pack-fete'
            ? "Demander un devis événement"
            : pack.id === 'menu-weekend'
            ? "Voir détails"
            : "Commander maintenant"}
        </button>
      </div>
    </div>
  );
};

export default PackCard;
