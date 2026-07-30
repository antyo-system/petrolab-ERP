import React, { useState } from 'react';
import { Package, Search, Plus, AlertCircle, ShoppingCart } from 'lucide-react';
import { PetrolabProduct } from '../../types/erp';

interface ProductCatalogProps {
  products: PetrolabProduct[];
  onOpenCreatePR: () => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ products, onOpenCreatePR }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['ALL', 'Sampling Supplies', 'Testing Equipment', 'Containers', 'Consumables'];

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '18px', color: 'var(--text-main)' }}>Sampling Supplies & Equipment Inventory Catalog</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Katalog produk resmi Petrolab: Syringe, Vacuum Pump, Fuelstat, Schott Glass, Botol HDPE VIM, Can Plastik, Sample Bottle, & Hose</p>
        </div>
        
        <button className="btn btn-primary" onClick={onOpenCreatePR}>
          <Plus width={16} height={16} /> + Order / Restock Supplies
        </button>
      </div>

      {/* Filter Tabs & Search */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="nav-search" style={{ width: '280px' }}>
          <Search className="nav-search-icon" />
          <input
            type="text"
            placeholder="Search Syringe, Schott Glass, Hose..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Product Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {filteredProducts.map(product => (
          <div key={product.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ position: 'relative', height: '160px', borderRadius: '8px', overflow: 'hidden', marginBottom: '14px' }}>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#f8fafc', padding: '6px' }}
              />
              {product.badge && (
                <span className="badge badge-cyan" style={{ position: 'absolute', top: '10px', left: '10px' }}>
                  {product.badge}
                </span>
              )}
            </div>

            <div style={{ fontSize: '11px', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 700 }}>
              {product.sku} • {product.category}
            </div>

            <h3 style={{ fontSize: '15px', color: 'var(--text-main)', margin: '4px 0 8px' }}>
              {product.name}
            </h3>

            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px', flex: 1 }}>
              {product.description}
            </p>

            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              padding: '12px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 'auto'
            }}>
              <div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>Warehouse Stock</div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: product.stockQty <= product.minThreshold ? '#dc2626' : '#059669' }}>
                  {product.stockQty} {product.unit}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>Unit Price</div>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#004797' }}>
                  {formatCurrency(product.unitPrice)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
