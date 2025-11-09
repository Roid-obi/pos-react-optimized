import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { products } from './data/products';
import { getFromCache, setToCache } from './utils/searchCache';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import CartSummary from './components/CartSummary';

// Lazy load untuk AboutPage
const AboutPage = lazy(() => import('./components/AboutPage'));

// Helper functions untuk localStorage
const saveCartToStorage = (cart) => {
  localStorage.setItem('pos-cart', JSON.stringify(cart));
};

const loadCartFromStorage = () => {
  try {
    const saved = localStorage.getItem('pos-cart');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.warn('Gagal memuat keranjang dari localStorage');
    return [];
  }
};

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState(() => loadCartFromStorage());
  const [cacheHit, setCacheHit] = useState(false);
  const [view, setView] = useState('pos');

  // Simpan ke localStorage setiap cart berubah
  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  // Fungsi pembantu: filter produk dengan caching
  const filterProducts = (term) => {
    if (!term.trim()) {
      setCacheHit(false);
      return products;
    }

    const cacheKey = term.toLowerCase().trim();
    const cached = getFromCache(cacheKey);
    
    if (cached) {
      setCacheHit(true);
      return cached;
    }

    setCacheHit(false);
    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes(cacheKey) ||
      p.brand.toLowerCase().includes(cacheKey) ||
      p.category.toLowerCase().includes(cacheKey)
    );
    
    setToCache(cacheKey, filtered);
    return filtered;
  };

  // Gunakan useMemo untuk optimasi
  const filteredProducts = useMemo(() => {
    return filterProducts(searchTerm);
  }, [searchTerm]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f5f6fa',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '20px' 
      }}>
        {/* Header */}
        <header style={{ 
          marginBottom: '32px',
          textAlign: 'center'
        }}>
          <h1 style={{ 
            color: '#3C467B', 
            margin: '0 0 8px 0',
            fontSize: '32px',
            fontWeight: '700'
          }}>
            🛒 Point of Sales
          </h1>
          <p style={{ 
            color: '#7f8c8d', 
            margin: '0',
            fontSize: '16px'
          }}>
            Aplikasi POS yang Dioptimalkan untuk Performa Tinggi
          </p>
        </header>

        {/* Navigation */}
        <nav style={{ 
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'center',
          gap: '12px'
        }}>
          <button
            onClick={() => setView('pos')}
            style={{
              padding: '12px 24px',
              backgroundColor: view === 'pos' ? '#3C467B' : 'white',
              color: view === 'pos' ? 'white' : '#3C467B',
              border: `2px solid #3C467B`,
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
              transition: 'all 0.2s ease',
            }}
          >
            POS
          </button>
          <button
            onClick={() => setView('about')}
            style={{
              padding: '12px 24px',
              backgroundColor: view === 'about' ? '#3C467B' : 'white',
              color: view === 'about' ? 'white' : '#3C467B',
              border: `2px solid #3C467B`,
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
              transition: 'all 0.2s ease',
            }}
          >
            Tentang
          </button>
        </nav>

        {/* Main Content */}
        <main>
          {view === 'pos' ? (
            <>
              <CartSummary cart={cart} />
              <SearchBar onSearch={setSearchTerm} />
              
              {/* Cache Indicator */}
              {searchTerm && (
                <div style={{ 
                  marginBottom: '16px',
                  padding: '8px 12px',
                  backgroundColor: cacheHit ? '#e8f5e8' : '#fff3cd',
                  border: `1px solid ${cacheHit ? '#d4edda' : '#ffeaa7'}`,
                  borderRadius: '6px',
                  fontSize: '14px'
                }}>
                  {cacheHit ? (
                    <span style={{ color: '#155724' }}>
                      ✅ Menampilkan hasil dari cache
                    </span>
                  ) : (
                    <span style={{ color: '#856404' }}>
                      🔍 Menghitung hasil pencarian baru
                    </span>
                  )}
                </div>
              )}

              {/* Product Count */}
              <div style={{ 
                marginBottom: '12px',
                color: '#7f8c8d',
                fontSize: '14px'
              }}>
                Menampilkan {filteredProducts.length} produk
                {searchTerm && ` untuk "${searchTerm}"`}
              </div>

              <ProductList
                filteredProducts={filteredProducts}
                onAddToCart={handleAddToCart}
              />
            </>
          ) : (
            <Suspense fallback={
              <div style={{ 
                textAlign: 'center', 
                padding: '60px 20px',
                color: '#7f8c8d'
              }}>
                Memuat halaman...
              </div>
            }>
              <AboutPage />
            </Suspense>
          )}
        </main>

        {/* Footer */}
        <footer style={{ 
          marginTop: '48px',
          textAlign: 'center',
          padding: '20px',
          color: '#95a5a6',
          fontSize: '14px',
          borderTop: '1px solid #e0e0e0'
        }}>
          <p>Dibangun dengan React + Vite • Dioptimalkan untuk Performa</p>
        </footer>
      </div>
    </div>
  );
}

export default App;