import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

export function Navbar() {
  const { user, logout } = useAuth();
  const linkStyle = { color: 'white', textDecoration: 'none', padding: '8px 12px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', fontSize: '14px' };
  
  return (
    <nav style={{ padding: '15px', background: '#1e3c72', display: 'flex', gap: '10px', flexWrap: 'wrap', borderRadius: '8px' }}>
      <Link to="/" style={linkStyle}>🏠 Trang chủ</Link>
      <Link to="/products" style={linkStyle}>📱 Sản phẩm</Link>
      <Link to="/cart" style={linkStyle}>🛒 Giỏ hàng</Link>
      {user ? (
        <>
          <span style={{color: 'white', padding: '8px 12px'}}>Xin chào, {user.name}!</span>
          <Link to="/profile" style={linkStyle}>👤 Hồ sơ</Link>
          <button onClick={logout} style={{...linkStyle, background: 'red', border: 'none'}}>Đăng xuất</button>
        </>
      ) : (
        <>
          <Link to="/login" style={linkStyle}>🔐 Đăng nhập</Link>
          <Link to="/register" style={linkStyle}>📝 Đăng ký</Link>
        </>
      )}
      <Link to="/checkout" style={linkStyle}>💳 Thanh toán</Link>
      <Link to="/orders" style={linkStyle}>📦 Lịch sử</Link>
      <Link to="/about" style={linkStyle}>🏢 Về chúng tôi</Link>
      <Link to="/contact" style={linkStyle}>📞 Liên hệ</Link>
      <Link to="/faq" style={linkStyle}>❓ FAQ</Link>
      <Link to="/privacy" style={linkStyle}>🔒 Bảo mật</Link>
      <Link to="/terms" style={linkStyle}>📜 Điều khoản</Link>
      <Link to="/blog" style={linkStyle}>📰 Tin tức</Link>
      <Link to="/forgot-password" style={linkStyle}>🔑 Quên Pass</Link>
      <Link to="/settings" style={linkStyle}>⚙️ Cài đặt</Link>
      <Link to="/support" style={linkStyle}>🎧 Hỗ trợ</Link>
    </nav>
  );
}