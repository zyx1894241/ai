import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/VideoProcessing.css';
import { videoProcessingAPI } from '../App';

const VideoProcessing = () => {
  // 视频显示状态管理
  const originalVideoUrl = '/5.mp4'; // 固定原视频路径
  const aiProcessedVideoUrl = '/11月10日.mp4'; // 固定AI处理视频路径
  




  // 油滴检测的主要特性
  const detectionFeatures = [
    {
      id: 'realtime',
      icon: '⚡',
      title: '实时处理',
      description: '每帧仅需8ms处理时间，支持高速视频流分析'
    },
    {
      id: 'multiobject',
      icon: '🎯',
      title: '多目标跟踪',
      description: '同时跟踪多个油滴，分配唯一ID并记录运动轨迹'
    },
    {
      id: 'accuracy',
      icon: '🎯',
      title: '高精度检测',
      description: '采用YOLOv8模型，准确率高达95%以上'
    },
    {
      id: 'speedcalc',
      icon: '📏',
      title: '速度计算',
      description: '实时计算油滴运动速度，支持像素和实际物理单位转换'
    },
  ];

  return (
    <div className="video-processing-container">
      <header className="page-header">
        <h1>AI视频处理工作台</h1>
        <p className="page-subtitle">智能分析油滴运动轨迹与状态</p>
      </header>

      {/* 主要特性介绍 */}
      <section className="features-section">
        <h2>油滴检测核心能力</h2>
        <div className="features-grid">
          {detectionFeatures.map(feature => (
            <div className="feature-card" key={feature.id}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 视频处理工作区 */}
      <section className="video-workstation-section">
        <h2>视频处理中心</h2>
        <div className="video-columns">
          <div className="video-column">
            <h3>原始视频</h3>
            <video 
              src={originalVideoUrl} 
              autoPlay 
              muted 
              loop 
              playsInline
              className="video-element"
            />
          </div>
          
          <div className="video-column">
            <h3>AI实时处理视图</h3>
            <video 
              src={aiProcessedVideoUrl} 
              autoPlay 
              muted 
              loop 
              playsInline
              className="video-element"
            />
          </div>
        </div>
      </section>

      {/* 处理原理说明 */}
      <section className="processing-principle-section">
        <h2>处理原理</h2>
        <div className="principle-steps">
          <div className="principle-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>视频帧提取</h4>
              <p>从视频流中逐帧提取图像数据</p>
            </div>
          </div>
          <div className="principle-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>油滴检测</h4>
              <p>使用YOLOv8模型识别视频帧中的油滴</p>
            </div>
          </div>
          <div className="principle-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>目标跟踪</h4>
              <p>为每个油滴分配ID，记录运动轨迹</p>
            </div>
          </div>
          <div className="principle-step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h4>数据分析</h4>
              <p>计算速度、加速度等物理参数</p>
            </div>
          </div>
        </div>
      </section>

      {/* 页面导航 */}
      <div className="page-navigation">
        <Link to="/chapter4" className="nav-button prev">上一章</Link>
        <Link to="/chapter5" className="nav-button next">下一章</Link>
      </div>
    </div>
  );
};

export default VideoProcessing;