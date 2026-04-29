import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, CheckCircle, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { deliveryZones } from '../data/products';
import './Cart.css';

const Cart: React.FC = () => {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const [selectedZone, setSelectedZone] = useState(deliveryZones[1].id);
  const [paid, setPaid] = useState(false);

  const zone = deliveryZones.find(z => z.id === selectedZone)!;
  const total = subtotal + zone.price;

  if (paid) {
    return (
      <div className="cart-page page-enter">
        <div className="container">
          <div className="paid-box card">
            <CheckCircle size={64} color="var(--green)" />
            <h2>Commande confirmée !</h2>
            <p>Merci pour votre achat. Vous recevrez une confirmation par SMS.</p>
            <Link to="/" className="btn-primary" style={{ marginTop: 20, display: 'inline-block', width: 'auto', padding: '14px 36px' }}>
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-page page-enter">
        <div className="container">
          <div className="empty-cart card">
            <ShoppingBag size={64} color="var(--muted)" />
            <h2>Votre panier est vide</h2>
            <p>Découvrez nos viandes grillées et accompagnements</p>
            <Link to="/produits" className="btn-primary" style={{ marginTop: 20, display: 'inline-block', width: 'auto', padding: '14px 36px' }}>
              Voir nos produits
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-enter">
      <div className="container">
        <h1 className="section-title" style={{ textAlign: 'left', marginBottom: 4 }}>Mon Panier</h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: 28 }}>
          {items.length} article{items.length > 1 ? 's' : ''} dans votre panier
        </p>

        <div className="cart-layout">
          {/* Left column */}
          <div className="cart-items-col">
            <div className="cart-items card">
              <h3>Articles dans votre panier</h3>
              {items.map(item => (
                <div key={item.product.id} className="cart-item">
                  <div className="cart-item-color" style={{ background: item.product.category === 'viande' ? 'var(--crimson)' : item.product.category === 'sauce' ? '#E67E22' : '#F4B942' }}>
                    <span>{item.product.name.slice(0, 4)}</span>
                  </div>
                  <div className="cart-item-info">
                    <h4>{item.product.name}</h4>
                    <p>{item.product.price}€/{item.product.unit}</p>
                    <div className="qty-controls">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>–</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
                    </div>
                    <p className="item-total">{(item.product.price * item.quantity).toFixed(2)}€</p>
                  </div>
                  <button className="remove-btn" onClick={() => removeItem(item.product.id)}>
                    <Trash2 size={16} />
                    <span>Supprimer</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="delivery-select card">
              <h3>Zone de livraison</h3>
              {deliveryZones.map(z => (
                <label key={z.id} className="zone-option">
                  <input type="radio" name="zone" value={z.id} checked={selectedZone === z.id} onChange={() => setSelectedZone(z.id)} />
                  <span>{z.name}</span>
                  <span className="zone-price">{z.price === 0 ? 'Gratuit' : `${z.price}€`}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Right column: summary */}
          <div className="cart-summary-col">
            <div className="order-summary card">
              <h3>Résumé de la commande</h3>
              <div className="summary-row"><span>Sous-total</span><span>{subtotal.toFixed(2)}€</span></div>
              <div className="summary-row"><span>Frais de livraison</span><span>{zone.price === 0 ? 'Gratuit' : `${zone.price.toFixed(2)}€`}</span></div>
              <div className="summary-row total"><span>Total</span><span>{total.toFixed(2)}€</span></div>
              <div className="promo-row"><Link to="#" className="promo-link">Avez-vous un code promo ?</Link></div>
              <button className="btn-primary" onClick={() => setPaid(true)}>Passer au paiement</button>
              <div className="payment-methods">
                <p>Moyens de paiement acceptés</p>
                <div className="payment-icons">
                  <div className="pay-icon">V</div>
                  <div className="pay-icon" style={{ background: '#EB001B' }}>M</div>
                  <div className="pay-icon" style={{ background: '#003087' }}>P</div>
                  <div className="pay-icon" style={{ background: '#333' }}>A</div>
                </div>
                <div className="secure-badge">
                  <Shield size={14} color="var(--green)" />
                  <span>Paiement 100% sécurisé</span>
                </div>
              </div>
              <Link to="/produits" className="continue-link">Continuer mes achats</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
