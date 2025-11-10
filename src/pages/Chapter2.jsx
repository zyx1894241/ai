import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Chapter2.css';
import { motion } from 'framer-motion';
import experimentImage from '../utils/图片2.png';
import gridImage from '../utils/微信图片_20251109175243_676_92.png';

const Chapter2 = () => {
  const [voltage, setVoltage] = useState(400); // 设置初始平衡电压400V
  const maxVoltage = 800;
  const [oilDropPosition, setOilDropPosition] = useState({ x: '50%', y: 200 }); // 初始位置在中间
  const [isPaused, setIsPaused] = useState(false);
  const [velocity, setVelocity] = useState(0);
  const [motionState, setMotionState] = useState('stationary'); // stationary, acceleratingUp, uniformUp, acceleratingDown, uniformDown
  const animationRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  // 视频播放控制效果
  useEffect(() => {
    const video = document.getElementById('demoVideo');
    const playButton = document.getElementById('playButton');
    
    if (video && playButton) {
      const togglePlay = () => {
        if (video.paused) {
          video.play();
          setIsPlaying(true);
          playButton.textContent = '点击暂停';
        } else {
          video.pause();
          setIsPlaying(false);
          playButton.textContent = '点击播放';
        }
      };
      
      playButton.addEventListener('click', togglePlay);
      
      return () => {
        playButton.removeEventListener('click', togglePlay);
      };
    }
  }, []);

  // 动画效果 - 实现加速后匀速运动，符合正确的受力平衡关系
  useEffect(() => {
    if (isPaused) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    let newVelocity = velocity;
    let newState = motionState;
    
    const animate = () => {
      // 平衡电压为400V，此时油滴静止
      if (voltage === 400) {
        // 受力平衡状态：电场力 = 重力
        newVelocity = 0;
        newState = 'stationary';
      } 
      // 电压大于平衡电压，油滴向上运动
      else if (voltage > 400) {
        // 确保状态正确转换
        if (newState === 'stationary' || newState === 'acceleratingDown' || newState === 'uniformDown') {
          newState = 'acceleratingUp';
          newVelocity = 0;
        }
        
        if (newState === 'acceleratingUp') {
          // 加速阶段：电场力 > 重力 + 空气阻力
          const voltageDifference = voltage - 400; // 超过平衡电压的部分
          const netForceUp = 0.006 * voltageDifference; // 增大加速度，使效果更明显
          newVelocity += netForceUp;
          
          // 当速度增加，空气阻力增大，达到平衡时进入匀速状态
          const terminalUpSpeed = 0.01 * voltageDifference;
          if (newVelocity >= terminalUpSpeed) {
            newVelocity = terminalUpSpeed;
            newState = 'uniformUp';
          }
        }
        // 匀速上升状态
        else if (newState === 'uniformUp') {
          // 保持匀速
        }
      }
      // 电压小于平衡电压或为0，油滴向下运动
      else {
        // 确保状态正确转换
        if (newState === 'stationary' || newState === 'acceleratingUp' || newState === 'uniformUp') {
          newState = 'acceleratingDown';
          newVelocity = 0;
        }
        
        if (newState === 'acceleratingDown') {
          // 加速阶段：重力 > 电场力 + 空气阻力
          const voltageDifference = 400 - voltage; // 低于平衡电压的部分
          const netForceDown = 0.006 * voltageDifference; // 增大加速度，使效果更明显
          newVelocity -= netForceDown;
          
          // 当速度增加，空气阻力增大，达到平衡时进入匀速状态
          const terminalDownSpeed = -0.01 * voltageDifference;
          if (newVelocity <= terminalDownSpeed) {
            newVelocity = terminalDownSpeed;
            newState = 'uniformDown';
          }
        }
        // 匀速下降状态
        else if (newState === 'uniformDown') {
          // 保持匀速
        }
      }
      
      setMotionState(newState);
      setVelocity(newVelocity);
      
      // 只有在非静止状态下才更新位置
      if (newState !== 'stationary') {
        setOilDropPosition(prev => {
          let newY = prev.y - newVelocity;
          // 限制边界
          if (newY < 70) newY = 70;
          if (newY > 330) newY = 330;
          return {
            x: '50%', // 保持在中间位置
            y: newY
          };
        });
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [voltage, isPaused, velocity, motionState]);

  const resetPosition = () => {
    setOilDropPosition({ x: '50%', y: 200 }); // 重置到中间位置
    setVoltage(400); // 重置到平衡电压
    setIsPaused(false);
    setVelocity(0);
    setMotionState('stationary');
  };
  
  const increaseVoltage = () => {
    setVoltage(prev => Math.min(prev + 200, maxVoltage));
    setIsPaused(false);
  };
  
  const turnOffVoltage = () => {
    setVoltage(0);
    setIsPaused(false);
  };

  const formulaSteps = [
    { step: 1, formula: 'qE = mg', desc: '平衡时电场力等于重力' },
    { step: 2, formula: 'E = U/d', desc: '电场强度等于电压除以极板间距' },
    { step: 3, formula: 'q = (18π/√(2ρg)) × (η³/²d)/(√U)', desc: '最终计算元电荷的公式' }
  ];

  return (
    <div className="chapter2-container">
      <header className="chapter-header">
        <h1>电荷量子化的验证：密立根油滴实验与动态法的精妙设计</h1>
        <p className="chapter-subtitle">从宏观现象探究微观世界的里程碑实验</p>
      </header>

      <section className="significance-section">
        <h2>密立根油滴实验的重要意义</h2>
        <div className="significance-content">
          <div className="significance-text">
            <p>密立根油滴实验是物理学史上的里程碑，它首次精确测量了电子电荷，证实了电荷的量子化特性，为量子理论提供了坚实的实验基础。通过巧妙设计，将微观粒子的电荷测量转化为宏观可观测的油滴运动。</p>
          </div>
          <div className="experiment-image">
            <img src={experimentImage} alt="密立根油滴实验装置" />
          </div>
        </div>
        </section>
  
        <section className="simulation-section">
        <h2>油滴在电场中的动态运动模拟</h2>
        <div className="simulation-area">
          <div className="upper-plate">正极板</div>
          <div className="middle-area" style={{ backgroundImage: `url(${gridImage})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}>
            <div 
              className="oil-drop"
              style={{ 
                position: 'absolute',
                left: oilDropPosition.x,
                transform: 'translateX(-50%) translateY(-50%)',
                top: `${oilDropPosition.y}px`,
                fontSize: '12px',
                display: 'block'
              }}
            >
              ⚪
            </div>
            
            {/* 受力示意图 */}
            <div className="forces">
              <div className="force gravity active">重力↓</div> {/* 重力始终存在 */}
              <div className={`force electric ${voltage > 0 ? 'active' : ''}`}>电场力↑</div>
              <div className="force buoyancy">浮力↑</div>
              <div className={`force viscosity ${motionState === 'uniformUp' || motionState === 'uniformDown' ? 'active' : ''}`}>
                {motionState === 'uniformUp' ? '粘滞阻力↓' : 
                 motionState === 'uniformDown' ? '粘滞阻力↑' : '粘滞阻力'}
              </div>
            </div>
          </div>
          <div className="lower-plate">负极板</div>
        </div>

        <div className="controls">
          <div className="voltage-control">
            <label>电压 (V): {voltage.toFixed(0)}</label>
            <div className="voltage-buttons">
              <button onClick={increaseVoltage}>增大电压</button>
              <button onClick={turnOffVoltage}>关闭电压</button>
            </div>
          </div>
          <div className="control-buttons">
            <button onClick={() => setIsPaused(!isPaused)}>
              {isPaused ? '继续' : '暂停'}
            </button>
            <button onClick={resetPosition}>重置</button>
          </div>
          <div className="motion-status">
            运动状态: {motionState === 'stationary' ? '静止' :
                     motionState === 'acceleratingUp' ? '加速上升' :
                     motionState === 'uniformUp' ? '匀速上升' :
                     motionState === 'acceleratingDown' ? '加速下降' :
                     motionState === 'uniformDown' ? '匀速下降' : '未知'}
          </div>
        </div>
      </section>

      <section className="theory-section">
        <h2>实验思路解析</h2>
        <p>密立根油滴实验的核心思想是通过观测肉眼可见的油滴运动（宏观速度、电压），结合已知的物理定律（斯托克斯定律），来反推无法直接看见的微观粒子（电子）所携带的电荷（元电荷）。</p>
        
        <h3>动态法原理</h3>
        <p>动态法是密立根油滴实验的一种重要方法，通过测量油滴在电场作用下的上升和下降速度，计算油滴所带电荷。</p>
        
        <h3>公式推导过程</h3>
        <div className="formula-steps">
          {formulaSteps.map((item) => (
            <motion.div 
              key={item.step}
              className="formula-step"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="step-number">{item.step}</div>
              <div className="step-content">
                <div className="formula">{item.formula}</div>
                <div className="formula-desc">{item.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="video-demo-section">
        <h2>动态法实验模拟演示</h2>
        <div className="video-container">
          <video 
              className="demo-video" 
              id="demoVideo"
              playsInline
              preload="metadata"
            >
            <source src="/11月10日 (2).mp4" type="video/mp4" />
            您的浏览器不支持视频标签
          </video>
        </div>
        <button className="play-control" id="playButton">
          点击播放
        </button>
      </section>

      <div className="page-navigation">
        <Link to="/" className="nav-button">返回首页</Link>
        <Link to="/chapter3" className="nav-button next">下一章</Link>
      </div>
    </div>
  );
};

export default Chapter2;