import React from 'react';

const ProductRow = React.memo(({ product, onAddToCart }) => {
  return (
    <div
      style={{
        padding: '12px 16px',
        borderBottom: '1px solid #e0e0e0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'background-color 0.2s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#f8f9fa';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '4px' }}>
          {product.name}
        </div>
        <div style={{ fontSize: '14px', color: '#7f8c8d', marginBottom: '2px' }}>
          {product.brand} • {product.category}
        </div>
        <div style={{ fontSize: '12px', color: '#95a5a6' }}>
          Stok: {product.stock}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontWeight: '600', color: '#3C467B', minWidth: '80px', textAlign: 'right' }}>
          Rp{product.price.toLocaleString('id-ID')}
        </span>
        <button
          onClick={() => onAddToCart(product)}
          style={{
            padding: '8px 16px',
            backgroundColor: '#3C467B',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '500',
            fontSize: '14px',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#2a355e';
            e.target.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#3C467B';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Tambah
        </button>
      </div>
    </div>
  );
});

ProductRow.displayName = 'ProductRow';

export default ProductRow;