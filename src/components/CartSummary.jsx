import React from 'react';

const CartSummary = ({ cart }) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '12px',
        marginBottom: '24px',
        border: '1px solid #e0e0e0',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ 
            margin: '0 0 8px 0', 
            color: '#2c3e50',
            fontSize: '18px',
            fontWeight: '600'
          }}>
            Keranjang Belanja
          </h3>
          <p style={{ 
            margin: '0', 
            color: '#7f8c8d',
            fontSize: '14px'
          }}>
            Total item: <strong style={{ color: '#3C467B' }}>{totalItems}</strong>
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ 
            fontSize: '14px', 
            color: '#7f8c8d',
            marginBottom: '4px'
          }}>
            Total Belanja
          </div>
          <div style={{ 
            fontSize: '20px', 
            fontWeight: '700', 
            color: '#3C467B' 
          }}>
            Rp{totalPrice.toLocaleString('id-ID')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;