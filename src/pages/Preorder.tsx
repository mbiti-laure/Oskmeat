import React, { useState } from 'react';
import { Phone, CreditCard, Clock, CheckCircle } from 'lucide-react';
import { PreorderFormData } from '../types';
import { products } from '../data/products';
import './Preorder.css';

const initialForm: PreorderFormData = {
  name: '', phone: '',
  product: '', quantity: 1,
  date: '', time: '', message: '',
};

const Preorder: React.FC = () => {
  const [form, setForm] = useState<PreorderFormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'quantity' ? Number(value) : value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.product || !form.date || !form.time) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    setSubmitted(true);
  };

  const scheduleItems = [
    { day: 'Lundi – Jeudi', hours: null, open: false },
    { day: 'Vendredi', hours: '9h – 19h', open: true },
    { day: 'Samedi', hours: null, open: false },
    { day: 'Dimanche', hours: null, open: false },
  ];

  return (
    <div className="preorder-page page-enter">
      <div className="container">
        <div className="page-header">
          <h1 className="section-title">Précommande</h1>
          <p className="section-subtitle">Réservez vos viandes grillées à l'avance et soyez sûr d'être servi</p>
        </div>

        <div className="preorder-layout">
          {/* Sidebar */}
          <div className="preorder-sidebar">
            <div className="info-box card">
              <h3>Informations Importantes</h3>
              <div className="info-items">
                <div className="info-item">
                  <div className="info-icon"><Phone size={18} /></div>
                  <h4>Confirmation par SMS</h4>
                  <p>Votre précommande sera confirmée par SMS dans les 2 heures suivant votre commande</p>
                </div>
                <div className="info-item">
                  <div className="info-icon"><CreditCard size={18} /></div>
                  <h4>Paiement Flexible</h4>
                  <p>Payez à la livraison en espèces ou par carte, ou réglez en ligne de manière sécurisée.</p>
                </div>
                <div className="info-item">
                  <div className="info-icon"><Clock size={18} /></div>
                  <h4>Préparation Rapide</h4>
                  <p>Vos grillades sont préparées à l'avance pour un service plus rapide le jour J.</p>
                </div>
              </div>
            </div>

            <div className="schedule-box">
              <h3>Horaires de Précommande</h3>
              <div className="schedule-list">
                {scheduleItems.map((s, i) => (
                  <div key={i} className={`schedule-item ${s.open ? 'open' : ''}`}>
                    <span className="schedule-day">{s.day}</span>
                    {s.open ? (
                      <div className="schedule-right">
                        <span>{s.hours}</span>
                        <span className="badge badge-yellow" style={{ fontSize: '0.65rem' }}>Ouvert</span>
                      </div>
                    ) : (
                      <span className="schedule-closed">Précommandes fermées</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main form */}
          <div className="preorder-main">
            {submitted ? (
              <div className="success-box card">
                <CheckCircle size={56} color="var(--green)" />
                <h3>Précommande validée !</h3>
                <p>Vous recevrez une confirmation par SMS sous 2 heures. Merci de votre confiance !</p>
              </div>
            ) : (
              <div className="form-box card">
                <h2 className="form-title">Formulaire de<br />Précommande</h2>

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
                <div className="form-group">
                  <label className="label">Produit *</label>
                  <select name="product" className="input-field" value={form.product} onChange={handleChange}>
                    <option value="">Choisir un produit</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id}>{p.name} – {p.price}€/{p.unit}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="label">Quantité *</label>
                  <input name="quantity" type="number" min={1} className="input-field" value={form.quantity} onChange={handleChange} />
                </div>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="label">Date souhaitée *</label>
                    <input name="date" type="date" className="input-field" value={form.date} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="label">Heure souhaitée *</label>
                    <input name="time" type="time" className="input-field" value={form.time} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="label">Message (optionnel)</label>
                  <textarea name="message" className="input-field" rows={3} placeholder="Précisions sur votre commande..." value={form.message} onChange={handleChange} />
                </div>
                <button className="btn-primary" onClick={handleSubmit}>Valider ma précommande</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preorder;
