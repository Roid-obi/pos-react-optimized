import React from 'react';
import { FixedSizeList as List } from 'react-window';
import ProductRow from './ProductRow';

const ProductList = ({ filteredProducts, onAddToCart }) => {
  const Row = ({ index, style }) => (
    <div style={style}>
      <ProductRow
        product={filteredProducts[index]}
        onAddToCart={onAddToCart}
      />
    </div>
  );

  return (
    <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #e0e0e0' }}>
      <List
        height={600}
        itemCount={filteredProducts.length}
        itemSize={80}
        width="100%"
      >
        {Row}
      </List>
      {filteredProducts.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#7f8c8d',
          fontStyle: 'italic'
        }}>
          Tidak ada produk yang ditemukan
        </div>
      )}
    </div>
  );
};

export default ProductList;