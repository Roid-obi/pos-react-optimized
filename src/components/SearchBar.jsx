import React, { useState, useCallback, useEffect } from 'react';
import debounce from 'lodash.debounce';

const SearchBar = ({ onSearch }) => {
  const [input, setInput] = useState('');

  // Debounce callback dengan useCallback
  const debouncedSearch = useCallback(
    debounce((value) => {
      onSearch(value);
    }, 300),
    [onSearch]
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);
    debouncedSearch(value);
  };

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  return (
    <div style={{ marginBottom: '24px' }}>
      <input
        type="text"
        placeholder="Cari produk berdasarkan nama, brand, atau kategori..."
        value={input}
        onChange={handleChange}
        style={{
          width: '100%',
          padding: '12px 16px',
          fontSize: '16px',
          borderRadius: '8px',
          border: '2px solid #e0e0e0',
          outline: 'none',
          transition: 'border-color 0.2s ease',
          boxSizing: 'border-box',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = '#3C467B';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = '#e0e0e0';
        }}
      />
    </div>
  );
};

export default SearchBar;