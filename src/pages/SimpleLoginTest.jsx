import React from 'react';

const SimpleLoginTest = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      <h1>IT Talent Management</h1>
      <h2>Selamat Datang</h2>
      <p>Silakan masuk dengan akun Anda</p>
      
      <form>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="username">Username</label>
          <input 
            id="username" 
            name="username" 
            type="text" 
            placeholder="Masukkan username Anda" 
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: '1px solid #ccc', 
              borderRadius: '5px' 
            }}
          />
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="password">Password</label>
          <input 
            id="password" 
            name="password" 
            type="password" 
            placeholder="Masukkan password Anda" 
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: '1px solid #ccc', 
              borderRadius: '5px' 
            }}
          />
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label>
            <input type="checkbox" name="rememberMe" /> Ingat saya
          </label>
        </div>
        
        <button type="button" style={{ marginRight: '10px' }}>Lupa password?</button>
        <button type="submit">Masuk</button>
      </form>
      
      <p style={{ marginTop: '20px', fontSize: '12px' }}>
        Koneksi Anda dilindungi dengan enkripsi end-to-end
      </p>
      <p style={{ fontSize: '12px' }}>© 2025 IT Talent Management System</p>
      <p style={{ fontSize: '12px' }}>Platform terpercaya untuk mengelola talenta IT</p>
    </div>
  );
};

export default SimpleLoginTest;
