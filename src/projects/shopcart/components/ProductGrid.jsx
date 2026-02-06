import React from 'react';

const products = [
  { id: 1, name: '無線藍芽耳機 IPX8', price: 89.00, rating: 121, image: '🎧', color: '#1a1a1a' },
  { id: 2, name: 'AirPods Max', price: 559.00, rating: 131, image: '🎧', color: '#ff9a9e' },
  { id: 3, name: 'Bose 降噪耳機', price: 289.00, rating: 52, image: '🎧', color: '#333' },
  { id: 4, name: 'VIVEFOX 頭戴式', price: 39.00, rating: 421, image: '🎧', color: '#ff6b6b' },
  { id: 5, name: 'JBL TUNE 600BTNC', price: 59.00, rating: 85, image: '🎧', color: '#4a4a4a' },
  { id: 6, name: 'TAGRY 藍芽', price: 109.00, rating: 33, image: '🎧', color: '#4facfe' },
  { id: 7, name: 'Monster MNFLEX', price: 89.75, rating: 11, image: '🎧', color: '#000' },
  { id: 8, name: 'Mpow CH6', price: 569.00, rating: 121, image: '🎧', color: '#43e97b' },
];

const ProductCard = ({ product }) => (
  <div className="sc-card">
    <div className="sc-card-img-container">
      <div className="sc-card-heart">♡</div>
      <div style={{ fontSize: '4rem', color: product.color }}>{product.image}</div>
    </div>
    <div className="sc-card-info">
      <div className="sc-card-header">
        <h3 className="sc-card-title">{product.name}</h3>
        <span className="sc-card-price">${product.price}</span>
      </div>
      <p className="sc-card-desc">有機棉，公平貿易認證</p>
      <div className="sc-rating">
        ⭐⭐⭐⭐⭐ <span className="sc-rating-count">({product.rating})</span>
      </div>
      <button className="sc-btn sc-btn-outline sc-add-btn">
        加入購物車
      </button>
    </div>

    <style>{`
            .sc-card {
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }
            .sc-card-img-container {
                background: #f7f7f7;
                border-radius: 12px;
                height: 220px;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
            }
            .sc-card-heart {
                position: absolute;
                top: 10px;
                right: 15px;
                font-size: 1.2rem;
                cursor: pointer;
                color: #666;
            }
            .sc-card-header {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 0.5rem;
            }
            .sc-card-title {
                font-size: 1rem;
                font-weight: 700;
                color: #222;
                margin: 0;
            }
            .sc-card-price {
                font-weight: 700;
                color: #222;
            }
            .sc-card-desc {
                font-size: 0.8rem;
                color: #666;
                margin: 0 0 0.5rem 0;
            }
            .sc-rating {
                font-size: 0.8rem;
                color: #fdc500;
                margin-bottom: 1rem;
            }
            .sc-rating-count {
                color: #888;
            }
            .sc-add-btn {
                width: 100%;
                border-radius: 50px;
                padding: 0.5rem;
                font-size: 0.9rem;
            }
        `}</style>
  </div>
);

const ProductGrid = () => {
  return (
    <div className="sc-grid">
      {products.map(p => <ProductCard key={p.id} product={p} />)}

      <style>{`
                .sc-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                    gap: 2rem;
                }
            `}</style>
    </div>
  );
};

export default ProductGrid;
