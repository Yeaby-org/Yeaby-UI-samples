import React from 'react';

const Team = () => {
  const members = [
    {
      title: '企業流程與商業邏輯',
      role: 'Business Logic Consultant',
      exp: '現任經歷：全球頂尖科技管顧公司 (美商) - 資深顧問',
      desc: '我們不只寫 Code，更懂生意。協助梳理您的供應鏈、庫存或商業流程，將複雜的商業需求轉化為精準的系統邏輯。',
      icon: '⚙️'
    },
    {
      title: '前端體驗與開發',
      role: 'Frontend Lead',
      exp: '現任經歷：知名歐系外商科技公司 - 前端工程師主管',
      desc: '負責使用者介面 (UI/UX) 與互動體驗，確保您的產品不僅功能強大，更擁有國際級的操作流暢度與美感。',
      icon: '📊'
    },
    {
      title: '數據科學與轉型',
      role: 'Data Scientist',
      exp: '現任經歷：美商 Fortune 500 大製造業 - 資料科學家',
      desc: '協助您從數據中挖掘價值，無論是使用者行為分析、演算法優化或數位轉型策略，讓數據成為您的決策大腦。',
      icon: '🔬'
    },
    {
      title: '雲端架構與資安',
      role: 'Lead Architect',
      exp: '現任經歷：台灣上櫃雲端大廠 - 主任架構師',
      desc: '確保您的系統像大企業一樣穩定、安全，且具備高擴充性，從第一天就打好地基，避免未來流量變大時系統崩潰。',
      icon: '☁️'
    },
    {
      title: '專案管理與視覺動線規劃',
      role: 'PM & Visual Strategy',
      exp: '現任經歷：全球知名日系零售龍頭 - 營運經理',
      desc: '以日系企業嚴謹的 SOP 控管進度。將實體門市的「黃金陳列區域」概念應用於「網頁動線設計」，提升點擊率與轉換率。',
      icon: '🎨'
    }
  ];

  return (
    <section id="team" className="cp-section cp-team-section">
      <div className="cp-container">
        <h2 className="cp-title">我們的黃金陣容 (Core Team)</h2>
        <div className="cp-team-grid">
          {members.map((m, index) => (
            <div key={index} className="cp-team-card">
              <div className="cp-team-icon">{m.icon}</div>
              <h3 className="cp-team-role">{m.role}</h3>
              <h4 className="cp-team-title">{m.title}</h4>
              <p className="cp-team-exp">{m.exp}</p>
              <p className="cp-team-desc">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .cp-team-section {
          background-color: #fff;
        }
        .cp-team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .cp-team-card {
          background: var(--cp-bg-light);
          padding: 2rem;
          border-radius: 8px;
          border: 1px solid #eee;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .cp-team-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          border-color: var(--cp-accent);
        }
        .cp-team-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .cp-team-role {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--cp-primary);
          margin-bottom: 0.5rem;
          font-weight: 700;
        }
        .cp-team-title {
          font-size: 1.4rem;
          margin-bottom: 1rem;
          color: var(--cp-secondary);
        }
        .cp-team-exp {
          font-size: 0.9rem;
          font-weight: 600;
          color: #555;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #ddd;
        }
        .cp-team-desc {
          color: var(--cp-text-muted);
          font-size: 0.95rem;
        }
      `}</style>
    </section>
  );
};

export default Team;
