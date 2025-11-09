import React from 'react';

const AboutPage = () => {
  return (
    <div style={{ 
      padding: '40px 20px', 
      maxWidth: '600px', 
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        border: '1px solid #e0e0e0'
      }}>
        <h2 style={{ 
          color: '#3C467B', 
          marginBottom: '16px',
          fontSize: '24px',
          fontWeight: '600'
        }}>
          Tentang Aplikasi POS
        </h2>
        <p style={{ 
          lineHeight: '1.6', 
          color: '#5a6c7d',
          marginBottom: '16px'
        }}>
          Aplikasi Point of Sales (POS) ini dioptimalkan untuk menangani ribuan produk 
          dengan performa yang lancar menggunakan teknik-teknik modern React.
        </p>
        <p style={{ 
          lineHeight: '1.6', 
          color: '#5a6c7d',
          marginBottom: '24px'
        }}>
          Dibuat untuk pembelajaran <strong>performance optimization di React</strong> 
          dengan implementasi virtualisasi, memoization, caching, dan code splitting.
        </p>
        <div style={{
          display: 'inline-flex',
          gap: '8px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          {['React.memo', 'useMemo', 'useCallback', 'Virtualization', 'Caching', 'Code Splitting'].map(tech => (
            <span
              key={tech}
              style={{
                padding: '6px 12px',
                backgroundColor: '#3C467B',
                color: 'white',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '500'
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;