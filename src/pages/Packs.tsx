import React from 'react';
import { Link } from 'react-router-dom';
import PackCard from '../components/PackCard';
import { packs } from '../data/products';
import './Packs.css';

const Packs: React.FC = () => {
  return (
    <div className="packs-page page-enter">
      {/* Hero */}
      <section className="packs-hero">
        <span className="badge badge-red" style={{ marginBottom: 12 }}>Offres exclusives</span>
        <h1>Découvrez nos<br />Packs Spéciaux</h1>
        <p>Plus de saveurs, plus d'économies !<br />Profitez de nos offres exclusives pour vos repas en famille, entre amis ou pour vos événements.</p>
        <Link to="#packs-list" className="packs-hero-btn">
          Voir les offres disponibles
        </Link>
      </section>

      {/* Packs list */}
      <section className="section" id="packs-list">
        <div className="container">
          <h2 className="section-title">Nos Packs Promotionnels</h2>
          <p className="section-subtitle">
            Choisissez le pack qui correspond à vos besoins et économisez jusqu'à 20%
          </p>

          <div className="packs-list">
            {packs.map(pack => (
              <PackCard key={pack.id} pack={pack} />
            ))}
          </div>

          {/* Why packs */}
          <div className="why-packs card">
            <h3>Pourquoi choisir nos packs ?</h3>
            <div className="why-packs-items">
              <div className="why-pack-item">
                <div className="why-pack-icon"><span>+</span></div>
                <h4>Économie jusqu'à 20%</h4>
                <p>Des prix avantageux pour des portions généreuses</p>
              </div>
              <div className="why-pack-item">
                <div className="why-pack-icon">⚖️</div>
                <h4>Portions généreuses</h4>
                <p>Quantités adaptées pour satisfaire tous vos invités</p>
              </div>
              <div className="why-pack-item">
                <div className="why-pack-icon">✓</div>
                <h4>Viande braisée authentique</h4>
                <p>Recettes traditionnelles africaines respectées</p>
              </div>
              <div className="why-pack-item">
                <div className="why-pack-icon">🚀</div>
                <h4>Prêt à servir</h4>
                <p>Idéal pour vos événements, livraison incluse</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packs;
