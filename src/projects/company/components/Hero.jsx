import React from 'react';

const Hero = () => {
  return (
    <section className="cp-hero">
      <div className="cp-container">
        <div className="cp-hero-content">
          <h1 className="cp-hero-title">
            為什麼選擇我們？<br />
            <span className="highlight">「正規軍」的品質，創業期的夥伴</span>
          </h1>
          <p className="cp-hero-desc">
            我們不是單打獨鬥的工程師，而是一支由 5 位來自頂尖企業的主管與資深專家組成的全方位技術團隊。
            用上市櫃公司與跨國外商的標準，來執行您的專案。
          </p>
          <div className="cp-hero-actions">
            <button className="cp-btn">立即諮詢</button>
            <button className="cp-btn cp-btn-outline">了解我們的團隊</button>
          </div>
        </div>
      </div>
      <style>{`
        .cp-hero {
          background: linear-gradient(135deg, #f0f4f8 0%, #d4e0eb 100%);
          padding: 8rem 0;
          position: relative;
          overflow: hidden;
        }
        .cp-hero-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 2;
        }
        .cp-hero-title {
          font-size: 3.5rem;
          line-height: 1.2;
          color: var(--cp-secondary);
          margin-bottom: 1.5rem;
        }
        .cp-hero-title .highlight {
          color: var(--cp-primary);
        }
        .cp-hero-desc {
          font-size: 1.2rem;
          color: var(--cp-text-muted);
          margin-bottom: 2.5rem;
          line-height: 1.8;
        }
        .cp-hero-actions {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }
        .cp-btn-outline {
          background: transparent;
          border: 2px solid var(--cp-primary);
          color: var(--cp-primary);
        }
        .cp-btn-outline:hover {
          background: var(--cp-primary);
          color: white;
        }
        @media (max-width: 768px) {
          .cp-hero-title { font-size: 2.5rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
