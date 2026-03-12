import React, { useState } from 'react';
import './SearchBar.css';

const makes = ['All Makes', 'Toyota', 'BMW', 'Mercedes', 'Audi', 'Honda', 'Ford', 'Chevrolet', 'Tesla', 'Porsche'];

const SearchBar = ({ onSearch }) => {
  const [make, setMake] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ make, minPrice, maxPrice });
    }
  };

  return (
    <section className="search-section" id="inventory">
      <div className="search-container">
        <h2 className="search-title">Search Your Perfect Car</h2>
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-field">
            <label htmlFor="make">Make</label>
            <select
              id="make"
              value={make}
              onChange={(e) => setMake(e.target.value)}
            >
              {makes.map((m) => (
                <option key={m} value={m === 'All Makes' ? '' : m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="search-field">
            <label htmlFor="minPrice">Min Price ($)</label>
            <input
              id="minPrice"
              type="number"
              placeholder="e.g. 10,000"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              min="0"
            />
          </div>

          <div className="search-field">
            <label htmlFor="maxPrice">Max Price ($)</label>
            <input
              id="maxPrice"
              type="number"
              placeholder="e.g. 80,000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              min="0"
            />
          </div>

          <button type="submit" className="search-btn">
            🔍 Search
          </button>
        </form>
      </div>
    </section>
  );
};

export default SearchBar;
