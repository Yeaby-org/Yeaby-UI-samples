import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faSearch, faUser, faChevronDown } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  return (
    <nav className="sc-navbar">
      <div className="sc-nav-container">
        <div className="sc-logo">
          <FontAwesomeIcon icon={faShoppingCart} /> Yeaby
        </div>

        <div className="sc-nav-menu">
          <div className="sc-dropdown">
            分類 <FontAwesomeIcon icon={faChevronDown} style={{ fontSize: '0.8em', marginLeft: '4px' }} />
          </div>
          <div className="sc-link">優惠</div>
          <div className="sc-link">新品</div>
          <div className="sc-link">配送</div>
        </div>

        <div className="sc-search">
          <input type="text" placeholder="搜尋商品" />
          <span className="search-icon">
            <FontAwesomeIcon icon={faSearch} />
          </span>
        </div>

        <div className="sc-actions">
          <div className="sc-action-item">
            <FontAwesomeIcon icon={faUser} /> 帳戶
          </div>
          <div className="sc-action-item">
            <FontAwesomeIcon icon={faShoppingCart} /> 購物車
          </div>
        </div>
      </div>

      <style>{`
                .sc-navbar {
                    padding: 1rem 2rem;
                    border-bottom: 1px solid #eee;
                }
                .sc-nav-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 2rem;
                }
                .sc-logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: var(--primary-green);
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .sc-nav-menu {
                    display: flex;
                    gap: 1.5rem;
                    font-size: 0.95rem;
                    font-weight: 500;
                }
                .sc-search {
                    background: #f3f4f6;
                    border-radius: 50px;
                    padding: 0.5rem 1rem;
                    flex: 1;
                    max-width: 400px;
                    display: flex;
                    align-items: center;
                }
                .sc-search input {
                    border: none;
                    background: transparent;
                    width: 100%;
                    outline: none;
                }
                .sc-actions {
                    display: flex;
                    gap: 1.5rem;
                    font-weight: 500;
                    font-size: 0.9rem;
                }
                .sc-action-item {
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .sc-dropdown {
                    display: flex;
                    align-items: center;
                    cursor: pointer;
                }
            `}</style>
    </nav>
  );
};

export default Navbar;
