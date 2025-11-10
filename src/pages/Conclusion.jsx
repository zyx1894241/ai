import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Conclusion.css';
import { motion } from 'framer-motion';

const Conclusion = () => {
  return (
    <div className="conclusion-container">
      <motion.div 
        className="conclusion-text"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 2, 
          delay: 0.8,
          ease: "easeOut" 
        }}
      >
        <p>同学，你的电磁学探索之路才刚刚开始。</p>
        <p>你刚刚亲手追溯了从密立根的精巧设计到现代AI赋能的数据处理全过程。这不仅是一次实验的重现，更是一次科学精神的传承。希望这次探索能点燃你对物理世界更深层次的好奇。</p>
      </motion.div>
      
      <div className="conclusion-navigation">
        <Link to="/" className="nav-button">返回首页</Link>
        <Link to="/chapter5" className="nav-button prev">上一章</Link>
      </div>
    </div>
  );
};

export default Conclusion;