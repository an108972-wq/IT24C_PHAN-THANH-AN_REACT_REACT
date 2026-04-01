import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';
import { useOrder } from './OrderContext';

const pageStyle = { padding: '40px', textAlign: 'center', background: 'white', borderRadius: '10px', marginTop: '20px', minHeight: '300px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' };

export function Home() {
  return (
    <div style={pageStyle}>
      <h2>🏠 Trang Chủ</h2>
      <p>Thế Giới Điện Thoại xin chào!</p>
      <div style={{textAlign: 'left', maxWidth: '800px', margin: '0 auto'}}>
        <h3>Chào mừng đến với Shop Điện Thoại Chuyên Nghiệp</h3>
        <p>Chúng tôi cung cấp các mẫu điện thoại mới nhất từ iPhone, Samsung, Xiaomi với giá cả cạnh tranh và dịch vụ hậu mãi tận tâm.</p>
        <h4>Sản phẩm nổi bật:</h4>
        <ul>
          <li>iPhone 15 Pro Max - Camera tuyệt vời, hiệu năng mạnh mẽ</li>
          <li>Samsung Galaxy S24 - Màn hình AMOLED, pin lâu</li>
          <li>Xiaomi 14 - Thiết kế đẹp, giá hợp lý</li>
        </ul>
        <p>Khám phá ngay bộ sưu tập của chúng tôi!</p>
      </div>
    </div>
  );
}

export function Products() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [products] = useState([
    { id: 1, name: 'iPhone 15 Pro Max', price: 30000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=1', description: 'Điện thoại iPhone 15 Pro Max với camera tuyệt vời và hiệu năng mạnh mẽ.' },
    { id: 2, name: 'Samsung Galaxy S24', price: 25000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=2', description: 'Samsung Galaxy S24 với màn hình AMOLED và pin lâu.' },
    { id: 3, name: 'Xiaomi 14', price: 20000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=3', description: 'Xiaomi 14 với thiết kế đẹp và giá hợp lý.' },
    { id: 4, name: 'iPhone 14 Pro', price: 28000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=4', description: 'iPhone 14 Pro với Dynamic Island và camera 48MP.' },
    { id: 5, name: 'Samsung Galaxy A54', price: 12000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=5', description: 'Samsung Galaxy A54 giá rẻ với camera tốt.' },
    { id: 6, name: 'Xiaomi Redmi Note 12', price: 8000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=6', description: 'Xiaomi Redmi Note 12 với pin 5000mAh.' },
    { id: 7, name: 'iPhone 13', price: 22000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=7', description: 'iPhone 13 với chip A15 Bionic.' },
    { id: 8, name: 'Samsung Galaxy Z Fold 5', price: 35000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=8', description: 'Samsung Galaxy Z Fold 5 màn hình gập.' },
    { id: 9, name: 'Xiaomi 13 Pro', price: 18000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=9', description: 'Xiaomi 13 Pro camera Leica.' },
    { id: 10, name: 'iPhone SE 2022', price: 15000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=10', description: 'iPhone SE 2022 giá rẻ với Touch ID.' },
    { id: 11, name: 'Samsung Galaxy S23', price: 23000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=11', description: 'Samsung Galaxy S23 với Snapdragon 8 Gen 2.' },
    { id: 12, name: 'Xiaomi Poco X4 Pro', price: 7000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=12', description: 'Xiaomi Poco X4 Pro gaming phone.' },
    { id: 13, name: 'iPhone 15', price: 27000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=13', description: 'iPhone 15 với thiết kế mới và hiệu năng tốt.' },
    { id: 14, name: 'Samsung Galaxy S24 Ultra', price: 32000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=14', description: 'Samsung Galaxy S24 Ultra với S Pen.' },
    { id: 15, name: 'Xiaomi 14 Ultra', price: 25000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=15', description: 'Xiaomi 14 Ultra camera chuyên nghiệp.' },
    { id: 16, name: 'iPhone 14', price: 24000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=16', description: 'iPhone 14 với camera cải tiến.' },
    { id: 17, name: 'Samsung Galaxy A34', price: 10000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=17', description: 'Samsung Galaxy A34 giá phải chăng.' },
    { id: 18, name: 'Xiaomi Redmi Note 13', price: 9000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=18', description: 'Xiaomi Redmi Note 13 pin lớn.' },
    { id: 19, name: 'iPhone 12', price: 18000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=19', description: 'iPhone 12 với 5G.' },
    { id: 20, name: 'Samsung Galaxy Z Flip 5', price: 28000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=20', description: 'Samsung Galaxy Z Flip 5 màn hình gập nhỏ gọn.' },
    { id: 21, name: 'Xiaomi 12', price: 16000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=21', description: 'Xiaomi 12 với thiết kế đẹp.' },
    { id: 22, name: 'iPhone 11', price: 14000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=22', description: 'iPhone 11 camera kép.' },
    { id: 23, name: 'Samsung Galaxy S22', price: 20000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=23', description: 'Samsung Galaxy S22 hiệu năng cao.' },
    { id: 24, name: 'Xiaomi Poco X3', price: 6000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=24', description: 'Xiaomi Poco X3 gaming.' },
    { id: 25, name: 'iPhone XR', price: 12000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=25', description: 'iPhone XR màu sắc đẹp.' },
    { id: 26, name: 'Samsung Galaxy A14', price: 5000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=26', description: 'Samsung Galaxy A14 giá rẻ.' },
    { id: 27, name: 'Xiaomi Redmi 10', price: 4000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=27', description: 'Xiaomi Redmi 10 cơ bản.' },
    { id: 28, name: 'iPhone 8 Plus', price: 10000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=28', description: 'iPhone 8 Plus camera tốt.' },
    { id: 29, name: 'Samsung Galaxy Note 20', price: 18000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=29', description: 'Samsung Galaxy Note 20 với S Pen.' },
    { id: 30, name: 'Xiaomi Mi 11', price: 15000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=30', description: 'Xiaomi Mi 11 hiệu năng mạnh.' },
    { id: 31, name: 'iPhone 15 Pro', price: 29000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=31', description: 'iPhone 15 Pro titanium.' },
    { id: 32, name: 'Samsung Galaxy S24 Plus', price: 28000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=32', description: 'Samsung Galaxy S24 Plus màn hình lớn.' },
    { id: 33, name: 'Xiaomi 13', price: 17000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=33', description: 'Xiaomi 13 camera tốt.' },
    { id: 34, name: 'iPhone 14 Plus', price: 26000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=34', description: 'iPhone 14 Plus pin lâu.' },
    { id: 35, name: 'Samsung Galaxy A73', price: 14000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=35', description: 'Samsung Galaxy A73 camera 108MP.' },
    { id: 36, name: 'Xiaomi Redmi Note 11', price: 7500000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=36', description: 'Xiaomi Redmi Note 11 pin 5000mAh.' },
    { id: 37, name: 'iPhone 13 Mini', price: 20000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=37', description: 'iPhone 13 Mini nhỏ gọn.' },
    { id: 38, name: 'Samsung Galaxy Z Fold 4', price: 32000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=38', description: 'Samsung Galaxy Z Fold 4 màn hình gập.' },
    { id: 39, name: 'Xiaomi 12 Pro', price: 19000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=39', description: 'Xiaomi 12 Pro camera Leica.' },
    { id: 40, name: 'iPhone SE 2020', price: 13000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=40', description: 'iPhone SE 2020 giá rẻ.' },
    { id: 41, name: 'Samsung Galaxy S21', price: 19000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=41', description: 'Samsung Galaxy S21 camera tốt.' },
    { id: 42, name: 'Xiaomi Poco M4', price: 5500000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=42', description: 'Xiaomi Poco M4 giá rẻ.' },
    { id: 43, name: 'iPhone XS Max', price: 16000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=43', description: 'iPhone XS Max màn hình lớn.' },
    { id: 44, name: 'Samsung Galaxy A52', price: 11000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=44', description: 'Samsung Galaxy A52 camera 64MP.' },
    { id: 45, name: 'Xiaomi Redmi 9', price: 3500000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=45', description: 'Xiaomi Redmi 9 cơ bản.' },
    { id: 46, name: 'iPhone 7 Plus', price: 8000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=46', description: 'iPhone 7 Plus camera kép.' },
    { id: 47, name: 'Samsung Galaxy Note 10', price: 17000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=47', description: 'Samsung Galaxy Note 10 với S Pen.' },
    { id: 48, name: 'Xiaomi Mi 10', price: 14000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=48', description: 'Xiaomi Mi 10 hiệu năng tốt.' },
    { id: 49, name: 'iPhone 15 Plus', price: 27500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=49', description: 'iPhone 15 Plus pin lâu.' },
    { id: 50, name: 'Samsung Galaxy S24 FE', price: 22000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=50', description: 'Samsung Galaxy S24 FE giá hợp lý.' },
    { id: 51, name: 'Xiaomi 14 Pro', price: 23000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=51', description: 'Xiaomi 14 Pro camera chuyên nghiệp.' },
    { id: 52, name: 'iPhone 14 Pro Max', price: 31000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=52', description: 'iPhone 14 Pro Max camera 48MP.' },
    { id: 53, name: 'Samsung Galaxy A55', price: 13000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=53', description: 'Samsung Galaxy A55 camera tốt.' },
    { id: 54, name: 'Xiaomi Redmi Note 13 Pro', price: 10000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=54', description: 'Xiaomi Redmi Note 13 Pro pin lớn.' },
    { id: 55, name: 'iPhone 13 Pro', price: 25000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=55', description: 'iPhone 13 Pro camera Pro.' },
    { id: 56, name: 'Samsung Galaxy Z Flip 4', price: 25000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=56', description: 'Samsung Galaxy Z Flip 4 nhỏ gọn.' },
    { id: 57, name: 'Xiaomi 11', price: 13000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=57', description: 'Xiaomi 11 hiệu năng tốt.' },
    { id: 58, name: 'iPhone 12 Pro', price: 20000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=58', description: 'iPhone 12 Pro camera tốt.' },
    { id: 59, name: 'Samsung Galaxy S21 Ultra', price: 25000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=59', description: 'Samsung Galaxy S21 Ultra camera 108MP.' },
    { id: 60, name: 'Xiaomi Poco X5', price: 6500000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=60', description: 'Xiaomi Poco X5 gaming.' },
    { id: 61, name: 'iPhone X', price: 11000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=61', description: 'iPhone X Face ID.' },
    { id: 62, name: 'Samsung Galaxy A33', price: 9500000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=62', description: 'Samsung Galaxy A33 giá rẻ.' },
    { id: 63, name: 'Xiaomi Redmi 11', price: 4500000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=63', description: 'Xiaomi Redmi 11 cơ bản.' },
    { id: 64, name: 'iPhone 8', price: 9000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=64', description: 'iPhone 8 Touch ID.' },
    { id: 65, name: 'Samsung Galaxy Note 9', price: 15000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=65', description: 'Samsung Galaxy Note 9 với S Pen.' },
    { id: 66, name: 'Xiaomi Mi 9', price: 12000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=66', description: 'Xiaomi Mi 9 camera tốt.' },
    { id: 67, name: 'iPhone 15 Standard', price: 26500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=67', description: 'iPhone 15 tiêu chuẩn.' },
    { id: 68, name: 'Samsung Galaxy S23 Ultra', price: 29000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=68', description: 'Samsung Galaxy S23 Ultra với S Pen.' },
    { id: 69, name: 'Xiaomi 13 Ultra', price: 22000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=69', description: 'Xiaomi 13 Ultra camera chuyên nghiệp.' },
    { id: 70, name: 'iPhone 14 Standard', price: 25500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=70', description: 'iPhone 14 tiêu chuẩn.' },
    { id: 71, name: 'Samsung Galaxy A74', price: 15000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=71', description: 'Samsung Galaxy A74 camera 108MP.' },
    { id: 72, name: 'Xiaomi Redmi Note 12 Pro', price: 8500000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=72', description: 'Xiaomi Redmi Note 12 Pro pin lớn.' },
    { id: 73, name: 'iPhone 13 Pro Max', price: 27000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=73', description: 'iPhone 13 Pro Max camera tốt.' },
    { id: 74, name: 'Samsung Galaxy Z Fold 3', price: 30000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=74', description: 'Samsung Galaxy Z Fold 3 màn hình gập.' },
    { id: 75, name: 'Xiaomi 12 Ultra', price: 21000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=75', description: 'Xiaomi 12 Ultra camera Leica.' },
    { id: 76, name: 'iPhone SE 3', price: 15500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=76', description: 'iPhone SE 3 giá rẻ.' },
    { id: 77, name: 'Samsung Galaxy S22 Ultra', price: 26000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=77', description: 'Samsung Galaxy S22 Ultra camera 108MP.' },
    { id: 78, name: 'Xiaomi Poco M5', price: 5000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=78', description: 'Xiaomi Poco M5 giá rẻ.' },
    { id: 79, name: 'iPhone XS', price: 14000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=79', description: 'iPhone XS màn hình đẹp.' },
    { id: 80, name: 'Samsung Galaxy A53', price: 11500000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=80', description: 'Samsung Galaxy A53 camera tốt.' },
    { id: 81, name: 'Xiaomi Redmi 10A', price: 3000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=81', description: 'Xiaomi Redmi 10A cơ bản.' },
    { id: 82, name: 'iPhone 7', price: 7500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=82', description: 'iPhone 7 Home button.' },
    { id: 83, name: 'Samsung Galaxy Note 8', price: 13000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=83', description: 'Samsung Galaxy Note 8 với S Pen.' },
    { id: 84, name: 'Xiaomi Mi 8', price: 10000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=84', description: 'Xiaomi Mi 8 hiệu năng tốt.' },
    { id: 85, name: 'iPhone 15 Pro Max Titanium', price: 30500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=85', description: 'iPhone 15 Pro Max titanium.' },
    { id: 86, name: 'Samsung Galaxy S24 Edge', price: 27000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=86', description: 'Samsung Galaxy S24 Edge màn hình cong.' },
    { id: 87, name: 'Xiaomi 14 Max', price: 24000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=87', description: 'Xiaomi 14 Max camera tốt.' },
    { id: 88, name: 'iPhone 14 Pro Titanium', price: 28500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=88', description: 'iPhone 14 Pro titanium.' },
    { id: 89, name: 'Samsung Galaxy A75', price: 16000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=89', description: 'Samsung Galaxy A75 camera 108MP.' },
    { id: 90, name: 'Xiaomi Redmi Note 13 Max', price: 9500000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=90', description: 'Xiaomi Redmi Note 13 Max pin lớn.' },
    { id: 91, name: 'iPhone 13 Standard', price: 22500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=91', description: 'iPhone 13 tiêu chuẩn.' },
    { id: 92, name: 'Samsung Galaxy Z Flip 3', price: 22000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=92', description: 'Samsung Galaxy Z Flip 3 nhỏ gọn.' },
    { id: 93, name: 'Xiaomi 11 Pro', price: 14500000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=93', description: 'Xiaomi 11 Pro camera tốt.' },
    { id: 94, name: 'iPhone 12 Standard', price: 18500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=94', description: 'iPhone 12 tiêu chuẩn.' },
    { id: 95, name: 'Samsung Galaxy S21 Plus', price: 21000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=95', description: 'Samsung Galaxy S21 Plus màn hình lớn.' },
    { id: 96, name: 'Xiaomi Poco X4', price: 6000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=96', description: 'Xiaomi Poco X4 gaming.' },
    { id: 97, name: 'iPhone XR Red', price: 12500000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=97', description: 'iPhone XR màu đỏ.' },
    { id: 98, name: 'Samsung Galaxy A35', price: 10500000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=98', description: 'Samsung Galaxy A35 camera tốt.' },
    { id: 99, name: 'Xiaomi Redmi 12', price: 4000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=99', description: 'Xiaomi Redmi 12 cơ bản.' },
    { id: 100, name: 'iPhone 6S Plus', price: 6000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=100', description: 'iPhone 6S Plus cổ điển.' }
  ]);

  const categories = ['Tất cả', 'iPhone', 'Samsung', 'Xiaomi'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tất cả' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={pageStyle}>
      <h2>📱 Sản Phẩm</h2>
      <div style={{marginBottom: '20px', textAlign: 'center'}}>
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{padding: '10px', width: '300px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc'}}
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{padding: '10px', borderRadius: '5px', border: '1px solid #ccc'}}
        >
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', justifyItems: 'center'}}>
        {filteredProducts.map(product => (
          <div key={product.id} style={{border: '1px solid #ccc', padding: '15px', borderRadius: '10px', width: '100%', maxWidth: '250px', textAlign: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', transition: 'transform 0.2s', cursor: 'pointer'}} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
            <img src={product.image} width="150" alt={product.name} style={{borderRadius: '5px'}} onClick={() => navigate(`/product/${product.id}`)}/>
            <p style={{fontWeight: 'bold'}} onClick={() => navigate(`/product/${product.id}`)}>{product.name}</p>
            <p style={{color: '#1e3c72'}}>Giá: {product.price.toLocaleString()} VND</p>
            <p style={{fontSize: '12px', color: 'gray'}}>Danh mục: {product.category}</p>
            <button onClick={() => addToCart(product)} style={{padding: '8px 15px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer'}}>Thêm vào giỏ</button>
          </div>
        ))}
      </div>
      {filteredProducts.length === 0 && <p>Không tìm thấy sản phẩm nào.</p>}
    </div>
  );
}

export function Cart() {
  const { cart, removeFromCart, total } = useCart();
  return (
    <div style={pageStyle}>
      <h2>🛒 Giỏ Hàng</h2>
      {cart.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <div>
          {cart.map(item => (
            <div key={item.id} style={{border: '1px solid #ccc', padding: '10px', margin: '10px 0', borderRadius: '5px'}}>
              <p>{item.name} - Số lượng: {item.quantity} - Giá: {(item.price * item.quantity).toLocaleString()} VND</p>
              <button onClick={() => removeFromCart(item.id)} style={{padding: '5px', background: 'red', color: 'white', border: 'none', borderRadius: '3px'}}>Xóa</button>
            </div>
          ))}
          <h3>Tổng: {total.toLocaleString()} VND</h3>
        </div>
      )}
    </div>
  );
}

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Giả lập đăng nhập thành công
    const userData = { email, name: email.split('@')[0] };
    login(userData);
    alert('Đăng nhập thành công!');
    navigate('/');
  };

  return (
    <div style={pageStyle}>
      <h2>🔐 Đăng Nhập</h2>
      <form onSubmit={handleSubmit} style={{maxWidth: '300px', margin: '0 auto'}}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0'}} required />
        <input type="password" placeholder="Mật khẩu" value={password} onChange={(e) => setPassword(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0'}} required />
        <button type="submit" style={{width: '100%', padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px'}}>Đăng Nhập</button>
      </form>
    </div>
  );
}

export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = { name, email };
    register(userData);
    alert('Đăng ký thành công!');
    navigate('/');
  };

  return (
    <div style={pageStyle}>
      <h2>📝 Đăng Ký</h2>
      <form onSubmit={handleSubmit} style={{maxWidth: '300px', margin: '0 auto'}}>
        <input type="text" placeholder="Tên" value={name} onChange={(e) => setName(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0'}} required />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0'}} required />
        <input type="password" placeholder="Mật khẩu" value={password} onChange={(e) => setPassword(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0'}} required />
        <button type="submit" style={{width: '100%', padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px'}}>Đăng Ký</button>
      </form>
    </div>
  );
}

export function Profile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [tempUser, setTempUser] = useState(user || { name: '', email: '', phone: '' });

  const handleSave = () => {
    // Giả lập lưu (thực tế cần API)
    alert('Thông tin đã cập nhật!');
    setEditing(false);
  };

  if (!user) {
    return <div style={pageStyle}><h2>👤 Hồ Sơ Cá Nhân</h2><p>Vui lòng đăng nhập để xem hồ sơ.</p></div>;
  }

  return (
    <div style={pageStyle}>
      <h2>👤 Hồ Sơ Cá Nhân</h2>
      {editing ? (
        <div style={{maxWidth: '400px', margin: '0 auto'}}>
          <input type="text" value={tempUser.name} onChange={(e) => setTempUser({...tempUser, name: e.target.value})} placeholder="Tên" style={{width: '100%', padding: '10px', margin: '10px 0'}} />
          <input type="email" value={tempUser.email} onChange={(e) => setTempUser({...tempUser, email: e.target.value})} placeholder="Email" style={{width: '100%', padding: '10px', margin: '10px 0'}} />
          <input type="tel" value={tempUser.phone || ''} onChange={(e) => setTempUser({...tempUser, phone: e.target.value})} placeholder="Số điện thoại" style={{width: '100%', padding: '10px', margin: '10px 0'}} />
          <button onClick={handleSave} style={{padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px', marginRight: '10px'}}>Lưu</button>
          <button onClick={() => setEditing(false)} style={{padding: '10px', background: 'gray', color: 'white', border: 'none', borderRadius: '5px'}}>Hủy</button>
        </div>
      ) : (
        <div style={{maxWidth: '400px', margin: '0 auto'}}>
          <p><strong>Tên:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Số điện thoại:</strong> {user.phone || 'Chưa cập nhật'}</p>
          <button onClick={() => setEditing(true)} style={{padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px'}}>Chỉnh sửa</button>
        </div>
      )}
    </div>
  );
}

export function Checkout() {
  const { cart, total, removeFromCart } = useCart();
  const { addOrder } = useOrder();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('cod');

  const handleOrder = () => {
    if (cart.length === 0) {
      alert('Giỏ hàng trống!');
      return;
    }
    if (!user) {
      alert('Vui lòng đăng nhập để đặt hàng!');
      navigate('/login');
      return;
    }
    if (!address.trim()) {
      alert('Vui lòng nhập địa chỉ giao hàng!');
      return;
    }

    // Tạo đơn hàng
    const order = {
      items: cart,
      total,
      address,
      payment,
      customer: user
    };

    addOrder(order);

    // Xóa giỏ hàng
    cart.forEach(item => removeFromCart(item.id));

    alert(`Đặt hàng thành công! Tổng: ${total.toLocaleString()} VND`);
    navigate('/orders');
  };

  return (
    <div style={pageStyle}>
      <h2>💳 Thanh Toán</h2>
      {!user && <p style={{color: 'red'}}>Vui lòng đăng nhập để tiếp tục thanh toán.</p>}
      {cart.length === 0 ? (
        <p>Giỏ hàng trống, không thể thanh toán.</p>
      ) : (
        <div style={{maxWidth: '600px', margin: '0 auto'}}>
          <h3>Sản phẩm:</h3>
          {cart.map(item => (
            <div key={item.id} style={{border: '1px solid #ccc', padding: '10px', margin: '10px 0'}}>
              <p>{item.name} x {item.quantity} - {(item.price * item.quantity).toLocaleString()} VND</p>
            </div>
          ))}
          <h3>Tổng: {total.toLocaleString()} VND</h3>
          <input type="text" placeholder="Địa chỉ giao hàng" value={address} onChange={(e) => setAddress(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0'}} required />
          <select value={payment} onChange={(e) => setPayment(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0'}}>
            <option value="cod">Thanh toán khi nhận hàng</option>
            <option value="card">Thẻ tín dụng</option>
          </select>
          <button onClick={handleOrder} style={{width: '100%', padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px'}}>Đặt hàng</button>
        </div>
      )}
    </div>
  );
}

export function OrderHistory() {
  const { orders } = useOrder();

  return (
    <div style={pageStyle}>
      <h2>📦 Lịch Sử Mua Hàng</h2>
      {orders.length === 0 ? (
        <p>Chưa có đơn hàng nào.</p>
      ) : (
        <div style={{maxWidth: '600px', margin: '0 auto'}}>
          {orders.map(order => (
            <div key={order.id} style={{border: '1px solid #ccc', padding: '10px', margin: '10px 0'}}>
              <p><strong>Đơn hàng #{order.id}</strong></p>
              <p>Ngày: {order.date}</p>
              <p>Tổng: {order.total.toLocaleString()} VND</p>
              <p>Trạng thái: {order.status}</p>
              <p>Địa chỉ: {order.address}</p>
              <p>Thanh toán: {order.payment === 'cod' ? 'Thanh toán khi nhận hàng' : 'Thẻ tín dụng'}</p>
              <details>
                <summary>Sản phẩm ({order.items.length})</summary>
                {order.items.map(item => (
                  <p key={item.id}>{item.name} x {item.quantity} - {(item.price * item.quantity).toLocaleString()} VND</p>
                ))}
              </details>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function About() {
  return (
    <div style={pageStyle}>
      <h2>🏢 Về Chúng Tôi</h2>
      <p>Shop Điện Thoại Chuyên Nghiệp là cửa hàng bán lẻ điện thoại di động hàng đầu Việt Nam. Chúng tôi cung cấp các sản phẩm chất lượng với giá cả hợp lý và dịch vụ hậu mãi tận tâm.</p>
      <p>Địa chỉ: 123 Đường ABC, Quận 1, TP.HCM</p>
      <p>Email: info@shopdienthoai.vn</p>
    </div>
  );
}

export function Contact() {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Tin nhắn đã gửi: ' + message);
    setMessage('');
  };

  return (
    <div style={pageStyle}>
      <h2>📞 Liên Hệ</h2>
      <p>Liên hệ với chúng tôi qua email hoặc form dưới đây.</p>
      <form onSubmit={handleSubmit} style={{maxWidth: '400px', margin: '0 auto'}}>
        <textarea placeholder="Nội dung tin nhắn" value={message} onChange={(e) => setMessage(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0', height: '100px'}} required></textarea>
        <button type="submit" style={{width: '100%', padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px'}}>Gửi</button>
      </form>
    </div>
  );
}

export function FAQ() {
  return (
    <div style={pageStyle}>
      <h2>❓ Các Câu Hỏi Thường Gặp</h2>
      <div style={{textAlign: 'left', maxWidth: '600px', margin: '0 auto'}}>
        <h3>Câu hỏi 1: Làm sao để đặt hàng?</h3>
        <p>Thêm sản phẩm vào giỏ và tiến hành thanh toán.</p>
        <h3>Câu hỏi 2: Chính sách đổi trả?</h3>
        <p>Đổi trả trong 7 ngày nếu sản phẩm lỗi.</p>
      </div>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <div style={pageStyle}>
      <h2>🔒 Chính Sách Bảo Mật</h2>
      <div style={{textAlign: 'left', maxWidth: '800px', margin: '0 auto'}}>
        <p>Chúng tôi cam kết bảo vệ thông tin cá nhân của bạn. Dữ liệu được mã hóa và không chia sẻ với bên thứ ba.</p>
        <h3>1. Thu thập thông tin</h3>
        <p>Chúng tôi thu thập thông tin cá nhân như tên, email, số điện thoại khi bạn đăng ký tài khoản hoặc đặt hàng.</p>
        <h3>2. Sử dụng thông tin</h3>
        <p>Thông tin được sử dụng để xử lý đơn hàng, cung cấp dịch vụ và cải thiện trải nghiệm người dùng.</p>
        <h3>3. Bảo mật dữ liệu</h3>
        <p>Dữ liệu được mã hóa và lưu trữ an toàn. Chúng tôi không bán hoặc chia sẻ thông tin với bên thứ ba.</p>
        <h3>4. Quyền của bạn</h3>
        <p>Bạn có quyền truy cập, sửa đổi hoặc xóa thông tin cá nhân của mình bất cứ lúc nào.</p>
        <p>Liên hệ chúng tôi nếu có câu hỏi về chính sách bảo mật.</p>
      </div>
    </div>
  );
}

export function Terms() {
  return (
    <div style={pageStyle}>
      <h2>📜 Điều Khoản Dịch Vụ</h2>
      <p>Bằng việc sử dụng website, bạn đồng ý với các điều khoản này. Vui lòng đọc kỹ trước khi mua hàng.</p>
    </div>
  );
}

export function Blog() {
  const navigate = useNavigate();
  const [posts] = useState([
    { id: 1, title: 'Top 10 điện thoại 2023', summary: 'Xem các mẫu hot nhất năm nay.', content: 'Nội dung đầy đủ về top 10 điện thoại 2023...' },
    { id: 2, title: 'Cách bảo vệ điện thoại', summary: 'Mẹo giữ máy bền lâu.', content: 'Nội dung về cách bảo vệ điện thoại...' }
  ]);

  return (
    <div style={pageStyle}>
      <h2>📰 Tin Tức</h2>
      <div style={{maxWidth: '600px', margin: '0 auto'}}>
        {posts.map(post => (
          <div key={post.id} style={{border: '1px solid #ccc', padding: '10px', margin: '10px 0'}}>
            <h3>{post.title}</h3>
            <p>{post.summary}</p>
            <button onClick={() => navigate(`/blog/${post.id}`)} style={{padding: '5px 10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px'}}>Đọc thêm</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Support() {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Tin nhắn hỗ trợ đã gửi: ' + message);
    setMessage('');
  };

  return (
    <div style={pageStyle}>
      <h2>🎧 Hỗ trợ</h2>
      <p>Gửi tin nhắn cho đội ngũ hỗ trợ của chúng tôi.</p>
      <form onSubmit={handleSubmit} style={{maxWidth: '400px', margin: '0 auto'}}>
        <textarea placeholder="Mô tả vấn đề của bạn" value={message} onChange={(e) => setMessage(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0', height: '100px'}} required></textarea>
        <button type="submit" style={{width: '100%', padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px'}}>Gửi hỗ trợ</button>
      </form>
    </div>
  );
}

export function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [products] = useState([
    { id: 1, name: 'iPhone 15 Pro Max', price: 30000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=1', description: 'Điện thoại iPhone 15 Pro Max với camera tuyệt vời và hiệu năng mạnh mẽ.' },
    { id: 2, name: 'Samsung Galaxy S24', price: 25000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=2', description: 'Samsung Galaxy S24 với màn hình AMOLED và pin lâu.' },
    { id: 3, name: 'Xiaomi 14', price: 20000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=3', description: 'Xiaomi 14 với thiết kế đẹp và giá hợp lý.' },
    { id: 4, name: 'iPhone 14 Pro', price: 28000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=4', description: 'iPhone 14 Pro với Dynamic Island và camera 48MP.' },
    { id: 5, name: 'Samsung Galaxy A54', price: 12000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=5', description: 'Samsung Galaxy A54 giá rẻ với camera tốt.' },
    { id: 6, name: 'Xiaomi Redmi Note 12', price: 8000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=6', description: 'Xiaomi Redmi Note 12 với pin 5000mAh.' },
    { id: 7, name: 'iPhone 13', price: 22000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=7', description: 'iPhone 13 với chip A15 Bionic.' },
    { id: 8, name: 'Samsung Galaxy Z Fold 5', price: 35000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=8', description: 'Samsung Galaxy Z Fold 5 màn hình gập.' },
    { id: 9, name: 'Xiaomi 13 Pro', price: 18000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=9', description: 'Xiaomi 13 Pro camera Leica.' },
    { id: 10, name: 'iPhone SE 2022', price: 15000000, category: 'iPhone', image: 'https://picsum.photos/300/300?random=10', description: 'iPhone SE 2022 giá rẻ với Touch ID.' },
    { id: 11, name: 'Samsung Galaxy S23', price: 23000000, category: 'Samsung', image: 'https://picsum.photos/300/300?random=11', description: 'Samsung Galaxy S23 với Snapdragon 8 Gen 2.' },
    { id: 12, name: 'Xiaomi Poco X4 Pro', price: 7000000, category: 'Xiaomi', image: 'https://picsum.photos/300/300?random=12', description: 'Xiaomi Poco X4 Pro gaming phone.' }
  ]);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <div style={pageStyle}><h2>Sản phẩm không tồn tại</h2></div>;

  return (
    <div style={pageStyle}>
      <h2>🔍 Chi Tiết Sản Phẩm</h2>
      <div style={{display: 'flex', alignItems: 'center', gap: '20px', maxWidth: '800px', margin: '0 auto'}}>
        <img src={product.image} width="300" alt={product.name} style={{borderRadius: '10px'}}/>
        <div>
          <h3>{product.name}</h3>
          <p><strong>Giá:</strong> {product.price.toLocaleString()} VND</p>
          <p><strong>Danh mục:</strong> {product.category}</p>
          <p>{product.description}</p>
          <button onClick={() => addToCart(product)} style={{padding: '10px 20px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer'}}>Thêm vào giỏ</button>
        </div>
      </div>
    </div>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Đã gửi email khôi phục đến: ${email}`);
  };

  return (
    <div style={pageStyle}>
      <h2>🔑 Quên Mật Khẩu</h2>
      <form onSubmit={handleSubmit} style={{maxWidth: '300px', margin: '0 auto'}}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{width: '100%', padding: '10px', margin: '10px 0'}} required />
        <button type="submit" style={{width: '100%', padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px'}}>Gửi</button>
      </form>
    </div>
  );
}

export function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('vi');
  const [theme, setTheme] = useState('light');

  return (
    <div style={pageStyle}>
      <h2>⚙️ Cài Đặt</h2>
      <div style={{maxWidth: '400px', margin: '0 auto', textAlign: 'left'}}>
        <h3>Tài khoản</h3>
        <button style={{padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px', marginBottom: '10px'}}>Thay đổi mật khẩu</button>
        <br />
        <button style={{padding: '10px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px', marginBottom: '20px'}}>Cập nhật thông tin</button>

        <h3>Thông báo</h3>
        <label>
          <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
          Nhận thông báo về đơn hàng
        </label>

        <h3>Giao diện</h3>
        <label>
          Ngôn ngữ:
          <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{marginLeft: '10px'}}>
            <option value="vi">Tiếng Việt</option>
            <option value="en">English</option>
          </select>
        </label>
        <br />
        <label>
          Chủ đề:
          <select value={theme} onChange={(e) => setTheme(e.target.value)} style={{marginLeft: '10px'}}>
            <option value="light">Sáng</option>
            <option value="dark">Tối</option>
          </select>
        </label>
      </div>
    </div>
  );
}

export function BlogDetail({ match }) {
  const { id } = useParams();
  const posts = [
    { id: 1, title: 'Cách Chọn Sản Phẩm Chất Lượng', content: 'Nội dung chi tiết về cách chọn sản phẩm...', author: 'Admin', date: '2023-10-01' },
    { id: 2, title: 'Xu Hướng Thời Trang 2024', content: 'Các xu hướng thời trang mới nhất...', author: 'Fashion Expert', date: '2023-10-05' },
    { id: 3, title: 'Mẹo Vặt Tiết Kiệm Khi Mua Sắm', content: 'Các mẹo để tiết kiệm khi mua sắm online...', author: 'Finance Guru', date: '2023-10-10' },
  ];
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) return <div style={pageStyle}><h2>❌ Bài viết không tồn tại</h2></div>;

  return (
    <div style={pageStyle}>
      <h2>📝 {post.title}</h2>
      <p><strong>Tác giả:</strong> {post.author} | <strong>Ngày:</strong> {post.date}</p>
      <div style={{textAlign: 'left', maxWidth: '800px', margin: '0 auto'}}>
        <p>{post.content}</p>
      </div>
    </div>
  );
}

export function NotFound() { return <div style={pageStyle}><h2>❌ Lỗi 404 - Không Thấy Trang</h2></div>; }