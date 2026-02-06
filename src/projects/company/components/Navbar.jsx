import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  return (
    <nav className="cp-navbar">
      <div className="cp-container cp-navbar-content">
        <div className="cp-logo">
          TechTeam <span className="cp-logo-dot">.</span>
        </div>
        <div className="cp-nav-links">
          <a href="#" className="cp-nav-link active">首頁</a>
          <a href="#about" className="cp-nav-link">關於我們</a>
          <a href="#services" className="cp-nav-link">服務項目</a>
          <a href="#team" className="cp-nav-link">專家團隊</a>
          <a href="#contact" className="cp-btn cp-nav-cta">聯絡我們</a>
        </div>
        <div className="cp-mobile-menu">
          <FontAwesomeIcon icon={faBars} />
        </div>
      </div>
      <style>{`
        .cp-navbar {
          background: #fff;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .cp-navbar-content {
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .cp-logo {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--cp-secondary);
          letter-spacing: -0.5px;
        }
        .cp-logo-dot {
          color: var(--cp-primary);
        }
        .cp-nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .cp-nav-link {
          text-decoration: none;
          color: var(--cp-text-muted);
          font-weight: 500;
          transition: color 0.2s;
        }
        .cp-nav-link:hover, .cp-nav-link.active {
          color: var(--cp-primary);
        }
        .cp-nav-cta {
          padding: 0.5rem 1.5rem;
          font-size: 0.9rem;
        }
        .cp-mobile-menu {
          display: none;
          font-size: 1.5rem;
          color: var(--cp-secondary);
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .cp-nav-links { display: none; }
          .cp-mobile-menu { display: block; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
