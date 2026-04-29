import React, { useState } from 'react';
import { Heart, Users, Star, BookOpen, MessageCircle, CheckCircle, Clock } from 'lucide-react';
import { EventFormData } from '../types';
import './Events.css';

const initialForm: EventFormData = {
  name: '', phone: '', email: '',
  eventType: '', date: '', location: '',
  guestCount: '', meats: '', message: '',
};

const Events: React.FC = () => {
  const [form, setForm] = useState<EventFormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.email || !form.eventType || !form.date || !form.guestCount) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="events-page page-enter">
      {/* Hero */}
      <section className="events-hero">
        <h1>Organisez votre<br />événement avec le<br /><span>authentique OSKMEAT</span></h1>
        <p>Viande braisée traditionnelle, service professionnel, livraison rapide — pour vos mariages, anniversaires, baptêmes et événements d'entreprise.</p>
        <a href="#event-form" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '16px 36px' }}>
          Faire une demande maintenant
        </a>
      </section>

      {/* Expertise */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Votre Événement,<br />Notre Expertise</h2>
          <div className="divider" />
          <p className="section-subtitle">
            OSKMEAT met son expertise culinaire à votre service pour faire de votre événement une réussite. Nous proposons des grillades authentiques préparées à la braise, avec des portions généreuses et une qualité premium.
          </p>
          <div className="event-types">
            {[
              { icon: <Heart size={22} />, title: 'Mariages', desc: 'Célébrez votre union avec des saveurs inoubliables qui marqueront vos invités' },
              { icon: <Users size={22} />, title: "Évènements d'Entreprise", desc: 'Impressionnez vos collaborateurs et clients avec un service traiteur de qualité' },
              { icon: <Star size={22} />, title: 'Anniversaires', desc: 'Rendez votre anniversaire mémorable avec nos grillades traditionnelles' },
              { icon: <BookOpen size={22} />, title: 'Baptêmes & Cérémonies', desc: 'Partagez des moments sacrés autour de plats authentiques et savoureux' },
            ].map((t, i) => (
              <div key={i} className="event-type-item">
                <div className="event-type-icon">{t.icon}</div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service + WhatsApp */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="service-section-inner">
            <div className="service-premium">
              <img
                src="https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80"
                alt="Service traiteur"
                className="service-img"
              />
              <h3>Service Traiteur Premium</h3>
              <p>Nos équipes expérimentées s'occupent de tout : préparation, présentation et service pour que vous puissiez profiter pleinement de votre événement.</p>
            </div>
            <div className="whatsapp-box">
              <h4>Contact Direct WhatsApp</h4>
              <p>Besoin d'une réponse rapide ? Contactez-nous directement</p>
              <a href="https://wa.me/33123456789" className="whatsapp-btn" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} />
                WhatsApp Direct
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section" id="event-form">
        <div className="container">
          <div className="form-section-inner">
            {submitted ? (
              <div className="success-box card" style={{ flex: 1 }}>
                <CheckCircle size={56} color="var(--green)" />
                <h3>Demande envoyée !</h3>
                <p>Notre équipe vous contactera sous 24 heures afin de finaliser les détails et établir un devis personnalisé.</p>
              </div>
            ) : (
              <div className="form-box card">
                <h2 className="form-title">Formulaire de<br />Demande d'Évènement</h2>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="label">Nom complet *</label>
                    <input name="name" type="text" className="input-field" placeholder="Votre nom et prénom" value={form.name} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="label">Téléphone *</label>
                    <input name="phone" type="tel" className="input-field" placeholder="06 12 34 56 78" value={form.phone} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="label">Email *</label>
                    <input name="email" type="email" className="input-field" placeholder="votre.email@exemple.com" value={form.email} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="label">Type d'évènement *</label>
                    <select name="eventType" className="input-field" value={form.eventType} onChange={handleChange}>
                      <option value="">Choisir un type</option>
                      <option value="mariage">Mariage</option>
                      <option value="anniversaire">Anniversaire</option>
                      <option value="entreprise">Évènement d'entreprise</option>
                      <option value="bapteme">Baptême & Cérémonie</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="label">Date de l'évènement *</label>
                    <input name="date" type="date" className="input-field" value={form.date} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="label">Nombre de personnes *</label>
                    <input name="guestCount" type="number" className="input-field" placeholder="Ex: 50" value={form.guestCount} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="label">Lieu de l'évènement</label>
                  <input name="location" type="text" className="input-field" placeholder="Ville ou adresse" value={form.location} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="label">Sélection des viandes souhaitées</label>
                  <input name="meats" type="text" className="input-field" placeholder="Poulet, mouton, bœuf..." value={form.meats} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="label">Message ou besoins spécifiques</label>
                  <textarea name="message" className="input-field" rows={4} placeholder="Précisez vos besoins..." value={form.message} onChange={handleChange} />
                </div>
                <button className="btn-primary" onClick={handleSubmit}>Envoyer ma demande</button>
              </div>
            )}

            <div className="quality-box">
              <h3>Notre Engagement Qualité</h3>
              <p>Une fois votre demande envoyée, notre équipe vous contactera sous 24 heures afin de finaliser les détails et établir un devis personnalisé. Avec OSKMEAT, bénéficiez d'un service fiable, ponctuel et savoureux.</p>
              <div className="quality-items">
                <div className="quality-item">
                  <div className="quality-icon"><Clock size={18} /></div>
                  <h4>Réponse Rapide</h4>
                  <p>Contact sous 24h</p>
                </div>
                <div className="quality-item">
                  <div className="quality-icon"><CheckCircle size={18} /></div>
                  <h4>Service Premium</h4>
                  <p>Qualité garantie</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
