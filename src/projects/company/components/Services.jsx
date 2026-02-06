import React from 'react';

const Services = () => {
  return (
    <section id="services" className="cp-section cp-services-section">
      <div className="cp-container">
        <h2 className="cp-title">我們能為您做什麼？</h2>
        <p className="cp-services-intro">
          我們專注於「從零打造」的客製化開發，不使用廉價套版工具。我們將外商企業的開發標準，應用於您的網站與 App 產品。
        </p>

        <div className="cp-services-list">
          <div className="cp-service-item">
            <div className="cp-service-content">
              <h3>企業級客製化網站開發 (Custom Web Development)</h3>
              <p className="cp-service-sub">適合：品牌形象官網、大型電商平台、企業內部管理系統 (Admin Dashboard)、SaaS 平台。</p>
              <ul className="cp-service-features">
                <li>
                  <strong>視覺與動線優化 (UI/UX + VMD)：</strong>
                  結合零售業「黃金陳列」邏輯與前端互動技術，我們設計的不只是好看的網頁，而是能引導使用者點擊、下單的高轉換率介面。
                </li>
                <li>
                  <strong>複雜商業邏輯實踐：</strong>
                  您的網站需要串接庫存、跑複雜的折扣計算、或是多層級的權限管理嗎？這正是我們（前 SAP 顧問與後端專家）最擅長的領域。
                </li>
                <li>
                  <strong>RWD 響應式與 SEO 架構：</strong>
                  確保在手機、平板、電腦上都有完美的瀏覽體驗，並在開發階段就置入搜尋引擎友善的程式架構。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .cp-services-section {
          background-color: var(--cp-secondary);
          color: white;
        }
        .cp-services-intro {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 4rem;
          font-size: 1.2rem;
          opacity: 0.9;
        }
        .cp-services-section .cp-title {
          color: white;
        }
        .cp-service-item {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 3rem;
          border-radius: 12px;
          margin-bottom: 2rem;
        }
        .cp-service-content h3 {
          font-size: 1.8rem;
          margin-bottom: 1rem;
          color: var(--cp-accent);
        }
        .cp-service-sub {
          font-size: 1.1rem;
          margin-bottom: 2rem;
          font-weight: 500;
          opacity: 0.9;
        }
        .cp-service-features {
          list-style: none;
          padding: 0;
        }
        .cp-service-features li {
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
          border-left: 3px solid var(--cp-primary);
        }
        .cp-service-features strong {
          color: white;
          display: block;
          margin-bottom: 0.3rem;
          font-size: 1.1rem;
        }
        .cp-service-features li {
          color: rgba(255, 255, 255, 0.8);
        }
      `}</style>
    </section>
  );
};

export default Services;
