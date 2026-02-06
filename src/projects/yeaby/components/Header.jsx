import React from 'react';

const Header = () => {
  return (
    <header className="header-outer">
      <div className="header container">
        <div className="logo">
          <span className="logo-icon">🐾</span>
          <span className="logo-text">Yeaby</span>
        </div>

        <nav className="nav-menu">
          <a href="#" className="nav-link active">首頁</a>
          <a href="#" className="nav-link">認識狗狗</a>
          <a href="#" className="nav-link">品種介紹</a>
          <a href="#" className="nav-link">照護知識</a>
          <a href="#" className="nav-link">行為訓練</a>
        </nav>

        <div className="header-actions">
          <button className="btn btn-primary">訂閱電子報</button>
        </div>
      </div>

      <style>{`
        .header-outer {
          padding-top: 1rem;
          padding-bottom: 1rem;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 2rem;
          gap: 2rem;
          background-color: #f4f4f5;
          border-radius: 16px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--text-dark);
        }
        
        .logo-icon {
          color: var(--primary-color);
          font-size: 1.8rem;
        }

        .nav-menu {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          font-size: 0.95rem;
          color: var(--text-gray);
          transition: color 0.2s;
        }

        .nav-link:hover, .nav-link.active {
          color: var(--text-dark);
          font-weight: 500;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: var(--primary-color);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s;
        }
        
        .icon-btn:hover {
          transform: scale(1.05);
        }
      `}</style>
    </header>
  );
};

export default Header;
