import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';

const FilterBar = () => {
  const filters = ['耳機類型', '價格', '評論', '顏色', '材質', '優惠'];

  return (
    <div className="sc-filters">
      <div className="sc-filter-group">
        {filters.map(filter => (
          <button key={filter} className="sc-filter-pill">
            {filter} <FontAwesomeIcon icon={faChevronDown} style={{ fontSize: '0.7em' }} />
          </button>
        ))}
        <button className="sc-filter-pill active">所有篩選</button>
      </div>

      <div className="sc-sort">
        <button className="sc-filter-pill">
          排序方式 <FontAwesomeIcon icon={faChevronDown} style={{ fontSize: '0.7em' }} />
        </button>
      </div>

      <style>{`
                .sc-filters {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 2rem;
                    flex-wrap: wrap;
                    gap: 1rem;
                }
                .sc-filter-group {
                    display: flex;
                    gap: 0.8rem;
                    flex-wrap: wrap;
                }
                .sc-filter-pill {
                    padding: 0.5rem 1rem;
                    border-radius: 20px;
                    border: none;
                    background: #f3f4f6;
                    color: #333;
                    font-weight: 500;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-size: 0.9rem;
                }
                .sc-filter-pill.active {
                    background: #e6e6e6;
                    font-weight: 600;
                }
            `}</style>
    </div>
  );
};

export default FilterBar;
