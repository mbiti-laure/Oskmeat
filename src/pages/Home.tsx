import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Star, BookOpen } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, testimonials } from '../data/products';
import './Home.css';

const Home: React.FC = () => {
  const popularProducts = products.filter(p => p.popular).slice(0, 3);

  return (
    <div className="home page-enter">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Savourez la viande africaine,{' '}
            <span className="hero-accent">tendre,<br />épicée,<br />authentique</span>
          </h1>
          <p>Découvrez nos spécialités grillées selon les traditions ancestrales africaines</p>
          <Link to="/produits" className="btn-primary hero-cta">
            Commander maintenant
          </Link>
        </div>
      </section>

      {/* Popular Products */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Nos Produits Populaires</h2>
          <p className="section-subtitle">
            Découvrez notre sélection de viandes grillées, préparées avec passion selon les recettes traditionnelles africaines
          </p>
          <div className="products-list">
            {popularProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Link to="/produits" className="btn-secondary" style={{ marginTop: 20 }}>
            Voir tous les produits
          </Link>
        </div>
      </section>

      {/* Why us */}
      <section className="section why-us">
        <div className="container">
          <h2 className="section-title">Pourquoi nous choisir ?</h2>
          <div className="divider" />
          <div className="why-list">
            <div className="why-item">
              <div className="why-icon"><span>+</span></div>
              <h3>Économie jusqu'à 20%</h3>
              <p>Des prix avantageux pour des portions généreuses</p>
            </div>
            <div className="why-item">
              <div className="why-icon"><Users size={20} /></div>
              <h3>Portions généreuses</h3>
              <p>Quantités adaptées pour satisfaire tous vos invités</p>
            </div>
            <div className="why-item">
              <div className="why-icon"><Star size={20} /></div>
              <h3>Viande braisée authentique</h3>
              <p>Recettes traditionnelles africaines respectées</p>
            </div>
            <div className="why-item">
              <div className="why-icon"><BookOpen size={20} /></div>
              <h3>Prêt à servir</h3>
              <p>Idéal pour vos événements, livraison incluse</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Témoignages Clients</h2>
          <div className="divider" />
          <p className="section-subtitle">Découvrez les retours de nos clients satisfaits</p>
          <div className="testimonials-list">
            {testimonials.map(t => (
              <div key={t.id} className="testimonial-card card">
                <div className="stars">{'★'.repeat(t.rating)}</div>
                <p className="testimonial-text">{t.text}</p>
                <p className="testimonial-author">- {t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-pulse" />
            <h3>Offre valable jusqu'à dimanche minuit</h3>
            <p>Dépêchez-vous ! Il ne reste plus que :</p>
            <div className="countdown">
              <div className="count-box"><span>12</span><small>h</small></div>
              <div className="count-box"><span>34</span><small>min</small></div>
              <div className="count-box"><span>56</span><small>s</small></div>
            </div>
            <Link to="/packs" className="cta-btn">
              Profiter de l'offre maintenant
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
