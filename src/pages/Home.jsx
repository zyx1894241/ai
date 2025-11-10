import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
  const [scrollY, setScrollY] = useState(0);
  const [showNavigation, setShowNavigation] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      // 当滚动到一定距离时显示导航菜单
      if (window.scrollY > window.innerHeight * 0.7) {
        setShowNavigation(true);
      } else {
        setShowNavigation(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 粒子背景动画配置
  const particles = Array.from({ length: 30 }, (_, i) => i);

  return (
    <div className="home-container">
      {/* 粒子背景效果 */}
      <div className="particles-container">
        {particles.map((particle, index) => (
          <motion.div
            key={index}
            className="particle"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 0.5 + 0.5,
              opacity: Math.random() * 0.5 + 0.2
            }}
            animate={{ 
              y: [
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight
              ],
              opacity: [0.2, 0.5, 0.2],
              x: [
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth
              ]
            }}
            transition={{ 
              duration: Math.random() * 20 + 30,
              repeat: Infinity,
              repeatType: "reverse",
              delay: Math.random() * 10
            }}
          />
        ))}
      </div>

      {/* 封面主视觉 */}
      <motion.header 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="hero-section-ai"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`
        }}
      >
        {/* 使用用户提供的封面作为背景 */}
        <div className="hero-content">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1.2 }}
          >
            <h1 className="hero-title">
              <span className="title-ai">AI</span>
              <span className="title-chinese">智眸油滴</span>
            </h1>
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
            >
              基于AI视觉技术驱动的密立根油滴实验智能化创新
            </motion.p>
            <motion.p 
              className="hero-english"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 1 }}
            >
              INTELLIGENT INNOVATION OF MILLIKAN OIL-DROP EXPERIMENT<br />
              DRIVEN BY AI VISION TECHNOLOGY
            </motion.p>
          </motion.div>

          {/* 移除下滑指示器 */}
        </div>
      </motion.header>



      {/* 底部按钮 - 快速开始 */}
      <motion.div
        className="quick-start-section"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        style={{ 
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '30vh',
          minHeight: '200px'
        }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link to="/chapter2" className="quick-start-button">
            立即开始探索
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;