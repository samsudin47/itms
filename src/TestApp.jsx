import React from 'react';

const TestApp = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#f3f4f6',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        maxWidth: '400px',
        width: '100%'
      }}>
        <h1 style={{ color: '#1f2937', marginBottom: '1rem' }}>
          Test React App
        </h1>
        <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
          Jika Anda melihat halaman ini, React berfungsi dengan baik.
        </p>
        <button
          style={{
            backgroundColor: '#7c3aed',
            color: 'white',
            padding: '12px 24px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
          onClick={() => alert('Button berfungsi!')}
        >
          Test Button
        </button>
      </div>
    </div>
  );
};

export default TestApp;
