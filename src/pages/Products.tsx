import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Product } from '../types';
import './Products.css';

type Category = 'tous' | 'viande' | 'accompagnement' | 'sauce';
type SortKey = 'name' | 'price-asc' | 'price-desc';

const Products: React.FC = () => {
  const [category, setCategory] = useState<Category>('tous');
  const [sort, setSort] = useState<SortKey>('name');

  const filtered = useMemo(() => {
    let list: Product[] = category === 'tous' ? products : products.filter(p => p.category === category);
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, sort]);

  return (
    <div className="products-page page-enter">
      <div className="container">
        <div className="page-header">
          <h1 className="section-title">Nos Produits</h1>
          <p className="section-subtitle">
            Découvrez notre gamme complète de viandes grillées et accompagnements traditionnels
          </p>
        </div>

        <div className="products-layout">
          {/* Filters sidebar */}
          <div className="filters-box card">
            <h3>Filtres</h3>
            <div className="filter-group">
              <label className="label">Catégorie</label>
              <select className="input-field" value={category} onChange={e => setCategory(e.target.value as Category)}>
                <option value="tous">Tous les produits</option>
                <option value="viande">Viandes</option>
                <option value="accompagnement">Accompagnements</option>
                <option value="sauce">Sauces</option>
              </select>
            </div>
            <div className="filter-group">
              <label className="label">Trier par</label>
              <select className="input-field" value={sort} onChange={e => setSort(e.target.value as SortKey)}>
                <option value="name">Nom (A-Z)</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
              </select>
            </div>
            <div className="filter-legend">
              <h4>Légende</h4>
              <div className="legend-items">
                <span><span className="legend-dot yellow" /> Populaire</span>
                <span><span className="legend-dot red" /> Épuisé</span>
              </div>
            </div>
          </div>

          {/* Products grid */}
          <div className="products-main">
            <div className="products-grid">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="delivery-info card">
              <div className="delivery-icon"><span>🛵</span></div>
              <div>
                <h4>Livraison Rapide</h4>
                <p>Service de qualité à votre porte</p>
              </div>
              <div className="delivery-details">
                <strong>Livraison dès 50€ de commande</strong>
                <p>Frais de livraison : <strong>15€</strong> (20€ pour Paris)</p>
                <p>Retrait gratuit à <strong>Évry</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
