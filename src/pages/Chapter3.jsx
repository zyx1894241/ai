import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Chapter3.css';
import { motion } from 'framer-motion';
// 视频已移至public目录

const Chapter3 = () => {
  

  const challenges = [
    {
      title: '耗时漫长',
      desc: '人工追踪油滴需保持高度专注，单次实验耗时2-3小时，仅能测量3-5个油滴，效率低下。',
      icon: '⏱️'
    },
    {
      title: '误差显著',
      desc: '肉眼判断油滴运动状态存在主观偏差，手动计时操作产生反应延迟，数据精确度难以保证。',
      icon: '🎯'
    },
    {
      title: '结论循环',
      desc: '实验数据量少且不准确，难以独立验证电荷量子化规律，陷入用教科书结论反证实验结果的循环。',
      icon: '📊'
    }
  ];

  return (
    <div className="chapter3-container">
      <header className="chapter-header">
        <h1>实验挑战</h1>
        <p className="chapter-subtitle">传统实验教学中的实际问题</p>
      </header>

      <section className="challenges-section">
        <h2>传统实验教学的三大困境</h2>
        
        <div className="challenges-intro">
          {/* 插入视频 */}
          <div className="video-container">
            <video autoPlay muted loop playsInline className="experiment-video">
              <source src="/3.mp4" type="video/mp4" />
              您的浏览器不支持视频播放。
            </video>
          </div>
          
          <div className="challenges-container">
            <div className="challenges-grid">
              {challenges.map((challenge, index) => (
                <motion.div
                  key={index}
                  className={`challenge-card ${index === 2 ? 'result-card' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="challenge-icon">{challenge.icon}</div>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.desc}</p>
                </motion.div>
              ))}
            </div>
            
            {/* 连接线表示因果关系 */}
            <div className="connection-lines">
              <motion.div 
                className="connection-line line-1"
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: '4rem', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }}
              />
              <motion.div 
                className="connection-line line-2"
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: '4rem', opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                viewport={{ once: true }}
              />
              <motion.div 
                className="connection-line line-3"
                initial={{ height: 0, opacity: 0 }}
                whileInView={{ height: '25%', opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.3 }}
                viewport={{ once: true }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="page-navigation">
        <Link to="/" className="nav-button">返回首页</Link>
        <Link to="/chapter2" className="nav-button prev">上一章</Link>
        <Link to="/chapter4" className="nav-button next">下一章</Link>
      </div>
    </div>
    );
};

export default Chapter3;