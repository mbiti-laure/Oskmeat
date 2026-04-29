import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="footer-logo">OSKMEAT</span>
            <p>Votre spécialiste en viandes grillées africaines. Authenticité, qualité et saveurs garanties.</p>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <ul>
              <li><MapPin size={14} /><span>123 Rue de la Viande, 91000 Évry</span></li>
              <li><Phone size={14} /><span>01 23 45 67 89</span></li>
              <li><Mail size={14} /><span>contact@oskmeat.fr</span></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Horaires</h4>
            <p>Lundi – Vendredi: 9h – 19h</p>
            <p>Samedi: 9h – 18h</p>
            <p>Dimanche: 10h – 16h</p>
          </div>

          <div className="footer-section">
            <h4>Liens Utiles</h4>
            <Link to="#">Politique de confidentialité</Link>
            <Link to="#">Conditions générales</Link>
            <Link to="#">Livraisons & Retours</Link>
            <Link to="#">FAQ</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 OSKMEAT. Tous droits réservés. Viandes grillées africaines authentiques.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
