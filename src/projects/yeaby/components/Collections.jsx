import React from 'react';

const CollectionCard = ({ title, subtitle, image, bgColor, btnColor }) => (
  <div className="col-card" style={{ backgroundColor: bgColor }}>
    <div className="card-content">
      <span className="discount">{subtitle}</span>
      <h3 className="card-title">{title}</h3>
      <button className="card-btn" style={{ backgroundColor: btnColor }}>閱讀更多</button>
    </div>
    <div className="card-image">
      <img src={image} alt={title} />
    </div>

    <style>{`
      .col-card {
        border-radius: 16px;
        padding: 1.5rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 220px;
        position: relative;
        overflow: hidden;
      }
      .card-content {
        z-index: 2;
        display: flex;
        flex-direction: column;
        justify-content: flex-end; /* Align content bottom-ish or top */
        gap: 0.5rem;
        height: 100%;
        width: 50%;
      }
      .discount {
        font-size: 0.9rem;
        color: var(--text-gray);
        font-weight: 500;
        letter-spacing: 1px;
        text-transform: uppercase;
      }
      .card-title {
        font-family: var(--font-body);
        font-weight: 600;
        font-size: 1.4rem;
        line-height: 1.2;
        margin-bottom: auto; /* Push button down */
      }
      .card-btn {
        padding: 0.5rem 1rem;
        border-radius: 6px;
        font-weight: 500;
        font-size: 0.9rem;
        width: fit-content;
        border: none;
        cursor: pointer;
        transition: opacity 0.2s;
      }
      .card-btn:hover {
        opacity: 0.9;
      }
      .card-image {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 50%;
        height: 90%;
        display: flex;
        align-items: flex-end;
        justify-content: center;
      }
      .card-image img {
        max-height: 100%;
        object-fit: contain;
      }
    `}</style>
  </div>
);

const Collections = ({ images }) => {
  return (
    <section className="collections container">
      <div className="collections-grid">
        <CollectionCard
          title="熱門品種"
          subtitle="POPULAR BREEDS"
          image={images.dog}
          bgColor="#F8F3F0"
          btnColor="#fff"
        />
        <CollectionCard
          title="行為訓練"
          subtitle="TRAINING GUIDE"
          image={images.cat}
          bgColor="#F0F5F8"
          btnColor="#fff"
        />
        <CollectionCard
          title="健康照護"
          subtitle="HEALTH CARE"
          image={images.bird}
          bgColor="#F0F8F3"
          btnColor="#fff"
        />
      </div>

      <style>{`
        .collections {
          padding-bottom: 5rem;
        }
        .collections-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }
      `}</style>
    </section>
  );
};

export default Collections;
