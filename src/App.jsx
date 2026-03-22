import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Book, 
  Video, 
  Calendar, 
  Download, 
  Sparkles, 
  Zap, 
  MessageSquare, 
  Instagram, 
  Youtube,
  Star,
  ChevronRight
} from 'lucide-react';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('ebook');

  const products = {
    ebook: [
      { id: 1, title: 'MZ를 위한 타로 기초', price: '15,000₩', icon: <Book className="w-6 h-6" /> },
      { id: 2, title: '연애운의 모든 것', price: '20,000₩', icon: <Book className="w-6 h-6" /> },
    ],
    video: [
      { id: 3, title: '실전 타로 리딩 클래스', price: '50,000₩', icon: <Video className="w-6 h-6" /> },
      { id: 4, title: '심화 타로 마스터 과정', price: '80,000₩', icon: <Video className="w-6 h-6" /> },
    ]
  };

  return (
    <div className="app-container">
      <div className="bg-gradient" />
      
      {/* Header / Nav */}
      <nav className="navbar">
        <h2 className="logo neon-text-pink">YJ TAROT</h2>
        <div className="nav-links">
          <a href="#shop">SHOP</a>
          <a href="#booking">BOOKING</a>
          <a href="#freebie">FREE</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-content"
        >
          <h1 className="hero-title flicker">
            영준<span className="neon-text-pink">타로샵</span>
          </h1>
          <p className="hero-subtitle">
            MZ 감성으로 풀어내는 당신의 운명, <br />
            사이버 펑크 무드 속에서 미래를 점쳐보세요.
          </p>
          <div className="hero-btns">
            <button className="btn-neon">
              상담 예약하기 <Calendar className="w-5 h-5" />
            </button>
            <button className="btn-neon" style={{ borderColor: 'var(--neon-cyan)', color: 'var(--neon-cyan)' }}>
              무료 PDF 받기 <Download className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="shop-section">
        <h2 className="section-title">DIGITAL <span className="neon-text-cyan">SHOP</span></h2>
        
        <div className="shop-tabs">
          <button 
            className={`tab-btn ${activeTab === 'ebook' ? 'active' : ''}`}
            onClick={() => setActiveTab('ebook')}
          >
            전자책
          </button>
          <button 
            className={`tab-btn ${activeTab === 'video' ? 'active' : ''}`}
            onClick={() => setActiveTab('video')}
          >
            동영상
          </button>
        </div>

        <div className="product-grid">
          {products[activeTab].map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ scale: 1.05 }}
              className="glass-card product-card"
            >
              <div className="product-icon">{product.icon}</div>
              <h3>{product.title}</h3>
              <p className="price">{product.price}</p>
              <button className="buy-btn">구매하기 <ChevronRight size={18}/></button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="booking-section">
        <div className="glass-card booking-container">
          <div className="booking-info">
            <h2 className="neon-text-pink">1:1 타로 상담</h2>
            <p>익명 보장, 힙한 감성의 실시간 상담입니다.</p>
            <ul>
              <li><Zap size={16} className="neon-text-cyan"/> 연애운 / 재물운 / 진로</li>
              <li><Zap size={16} className="neon-text-cyan"/> Zoom 또는 카카오톡 상담</li>
              <li><Zap size={16} className="neon-text-cyan"/> 30분 / 60분 코스</li>
            </ul>
            <button className="btn-neon">예약 가능한 시간 확인</button>
          </div>
          <div className="booking-visual">
            <Sparkles className="w-32 h-32 neon-text-pink flicker" />
          </div>
        </div>
      </section>

      {/* Freebie Section */}
      <section id="freebie" className="freebie-section neon-border-pink">
        <div className="freebie-content">
          <h2 className="neon-text-cyan">무료 리소스 제공</h2>
          <p>영준타로샵에서 제공하는 특별한 선물! <br/>타로 카드의 의미를 정리한 PDF를 무료로 드립니다.</p>
          <a href="#" className="download-link">
            <Download size={24} /> <span>Tarot_Meaning_Olaf_Ver.pdf</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo neon-text-pink">YOUNGJUN TAROT</div>
          <div className="social-links">
            <Instagram />
            <Youtube />
            <MessageSquare />
          </div>
          <p className="copyright">© 2026 YOUNGJUN TAROT SHOP. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
