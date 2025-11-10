import React, { useState, useEffect } from 'react';
import '../styles/OilDropletSystem.css';

const OilDropletSystem = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // 系统功能模块
  const features = [
    {
      id: 'detection',
      title: '油滴检测',
      description: '使用YOLOv8模型实时检测视频中的油滴，自动提取ROI区域内的目标',
      icon: '🔍'
    },
    {
      id: 'tracking',
      title: '目标跟踪',
      description: '为每个油滴分配唯一ID，记录运动轨迹，支持预测位置和处理遮挡情况',
      icon: '📍'
    },
    {
      id: 'speed',
      title: '速度计算',
      description: '实时计算油滴运动速度，支持像素和毫米单位转换，检测异常速度',
      icon: '⚡'
    },
    {
      id: 'analysis',
      title: '数据分析',
      description: '分析油滴运动状态，识别匀速运动，检测加速度异常，生成统计报告',
      icon: '📊'
    },
    {
      id: 'visualization',
      title: '可视化展示',
      description: '实时显示检测结果、轨迹、速度信息，并提供详细的图例说明',
      icon: '🎯'
    },
    {
      id: 'calibration',
      title: '尺度校准',
      description: '自动检测参考线，计算像素与实际毫米的比例，确保测量精度',
      icon: '📏'
    }
  ];

  // 技术栈信息
  const techStack = [
    { name: 'OpenCV', description: '图像处理和视频分析' },
    { name: 'YOLOv8', description: '目标检测模型' },
    { name: 'NumPy', description: '数值计算和数组处理' },
    { name: 'Pillow', description: '图像处理和中文显示' },
    { name: 'Ultralytics', description: 'YOLO模型实现' },
    { name: 'Math', description: '数学计算和几何分析' }
  ];

  // 工作流程步骤
  const workflowSteps = [
    {
      title: '1. 视频加载',
      description: '读取视频文件，初始化视频捕获器'
    },
    {
      title: '2. 区域检测',
      description: '自动检测ROI区域和方框边界线'
    },
    {
      title: '3. 尺度校准',
      description: '计算像素与实际毫米的比例关系'
    },
    {
      title: '4. 目标检测',
      description: '使用YOLOv8检测ROI内的油滴'
    },
    {
      title: '5. 目标跟踪',
      description: '为油滴分配ID，记录运动轨迹'
    },
    {
      title: '6. 状态分析',
      description: '计算速度、加速度，检测异常状态'
    },
    {
      title: '7. 结果可视化',
      description: '显示检测结果、轨迹和统计信息'
    }
  ];

  return (
    <div className="oil-droplet-system-container">
      <div className="fade-in" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)' }}>
        <h1 className="system-title">油滴运动检测与分析系统</h1>
        <p className="system-subtitle">基于YOLOv8的实时油滴跟踪与异常检测</p>

        {/* 导航菜单 */}
        <div className="navigation-tabs">
          <button 
            className={`nav-tab ${activeSection === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveSection('overview')}
          >
            系统概览
          </button>
          <button 
            className={`nav-tab ${activeSection === 'features' ? 'active' : ''}`}
            onClick={() => setActiveSection('features')}
          >
            核心功能
          </button>
          <button 
            className={`nav-tab ${activeSection === 'workflow' ? 'active' : ''}`}
            onClick={() => setActiveSection('workflow')}
          >
            工作流程
          </button>
          <button 
            className={`nav-tab ${activeSection === 'tech' ? 'active' : ''}`}
            onClick={() => setActiveSection('tech')}
          >
            技术栈
          </button>
        </div>

        {/* 内容区域 */}
        <div className="content-area">
          {/* 系统概览 */}
          {activeSection === 'overview' && (
            <div className="overview-section">
              <div className="overview-card">
                <h3>系统简介</h3>
                <p>该系统使用计算机视觉和深度学习技术，实现对视频中油滴运动的实时检测、跟踪和分析。系统采用YOLOv8模型进行目标检测，结合卡尔曼滤波等算法进行轨迹预测和异常检测，能够准确识别油滴的运动状态并提供详细的数据分析。</p>
              </div>
              
              <div className="key-functions">
                <h3>主要功能特点</h3>
                <ul>
                  <li>实时油滴检测与多目标跟踪</li>
                  <li>自动ROI区域识别和边界线检测</li>
                  <li>精确的速度和加速度计算</li>
                  <li>异常运动状态智能识别</li>
                  <li>油滴轨迹记录与可视化</li>
                  <li>运动状态预测与遮挡处理</li>
                  <li>实时数据统计与分析</li>
                  <li>友好的可视化界面和图例说明</li>
                </ul>
              </div>

              <div className="system-architecture">
                <h3>系统架构</h3>
                <div className="architecture-diagram">
                  <div className="arch-layer">
                    <span className="arch-label">输入层</span>
                    <div className="arch-item">视频文件</div>
                  </div>
                  <div className="arch-arrow">↓</div>
                  <div className="arch-layer">
                    <span className="arch-label">预处理层</span>
                    <div className="arch-item">ROI提取</div>
                    <div className="arch-item">边界线检测</div>
                    <div className="arch-item">尺度校准</div>
                  </div>
                  <div className="arch-arrow">↓</div>
                  <div className="arch-layer">
                    <span className="arch-label">检测层</span>
                    <div className="arch-item">YOLOv8推理</div>
                    <div className="arch-item">目标过滤</div>
                  </div>
                  <div className="arch-arrow">↓</div>
                  <div className="arch-layer">
                    <span className="arch-label">跟踪层</span>
                    <div className="arch-item">ID分配</div>
                    <div className="arch-item">轨迹记录</div>
                    <div className="arch-item">位置预测</div>
                  </div>
                  <div className="arch-arrow">↓</div>
                  <div className="arch-layer">
                    <span className="arch-label">分析层</span>
                    <div className="arch-item">速度计算</div>
                    <div className="arch-item">异常检测</div>
                    <div className="arch-item">状态分析</div>
                  </div>
                  <div className="arch-arrow">↓</div>
                  <div className="arch-layer">
                    <span className="arch-label">输出层</span>
                    <div className="arch-item">可视化显示</div>
                    <div className="arch-item">数据统计</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 核心功能 */}
          {activeSection === 'features' && (
            <div className="features-section">
              <div className="features-grid">
                {features.map((feature) => (
                  <div className="feature-card" key={feature.id}>
                    <div className="feature-icon">{feature.icon}</div>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 工作流程 */}
          {activeSection === 'workflow' && (
            <div className="workflow-section">
              <div className="workflow-steps">
                {workflowSteps.map((step, index) => (
                  <div className="workflow-step" key={index}>
                    <div className="step-number">{index + 1}</div>
                    <div className="step-content">
                      <h4>{step.title}</h4>
                      <p>{step.description}</p>
                    </div>
                    {index < workflowSteps.length - 1 && <div className="step-connector"></div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 技术栈 */}
          {activeSection === 'tech' && (
            <div className="tech-section">
              <div className="tech-stack-grid">
                {techStack.map((tech, index) => (
                  <div className="tech-card" key={index}>
                    <h3 className="tech-name">{tech.name}</h3>
                    <p className="tech-description">{tech.description}</p>
                  </div>
                ))}
              </div>
              
              <div className="python-code-info">
                <h3>Python代码结构</h3>
                <p>系统主要由以下核心模块组成：</p>
                <ul>
                  <li><strong>图像处理模块</strong>：负责图像预处理、ROI提取和边界检测</li>
                  <li><strong>目标检测模块</strong>：使用YOLOv8模型进行油滴检测</li>
                  <li><strong>目标跟踪模块</strong>：管理油滴ID分配和轨迹记录</li>
                  <li><strong>运动分析模块</strong>：计算速度、加速度和检测异常</li>
                  <li><strong>可视化模块</strong>：展示检测结果和统计信息</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* 底部信息 */}
        <div className="system-footer">
          <p>油滴运动检测与分析系统 | 基于Python & YOLOv8 | 实时视觉分析</p>
        </div>
      </div>
    </div>
  );
};

export default OilDropletSystem;