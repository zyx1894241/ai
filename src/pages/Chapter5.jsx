import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Chapter5.css';
import { motion, useAnimation } from 'framer-motion';
import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Chapter5 = () => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  // 图表引用
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // 油滴测量数据
  const oilDropData = [
    { id: '1', velocityUp: 0.000030, velocityDown: 0.000030, charge: 2.819736286, electronCount: 2, electronCharge: 3.219408548, error: 14.17410075 },
    { id: '2', velocityUp: 0.000090, velocityDown: 0.000030, charge: 9.767853022, electronCount: 6, electronCharge: 9.658225643, error: 1.122328301 },
    { id: '3', velocityUp: 0.000052, velocityDown: 0.000052, charge: 6.434749228, electronCount: 4, electronCharge: 6.438817095, error: 0.063217186 },
    { id: '5', velocityUp: 0.000165, velocityDown: 0.000331, charge: 54.66637346, electronCount: 34, electronCharge: 54.72994531, error: 0.116290603 },
    { id: '9', velocityUp: 0.000060, velocityDown: 0.001095, charge: 76.76340398, electronCount: 48, electronCharge: 77.26580515, error: 0.654480049 },
    { id: '11', velocityUp: 0.000247, velocityDown: 0.000042, charge: 38.97112426, electronCount: 24, electronCharge: 38.63290257, error: 0.867877673 },
    { id: '13', velocityUp: 0.000120, velocityDown: 0.000566, charge: 64.47796974, electronCount: 40, electronCharge: 64.38817095, error: 0.139270485 },
    { id: '14', velocityUp: 0.000060, velocityDown: 0.000323, charge: 25.45487768, electronCount: 16, electronCharge: 25.75526838, error: 1.180090911 },
    { id: '18', velocityUp: 0.000030, velocityDown: 0.000931, charge: 45.16277618, electronCount: 28, electronCharge: 45.07171967, error: 0.201618496 },
    { id: '19', velocityUp: 0.000110, velocityDown: 0.000271, charge: 34.28608785, electronCount: 21, electronCharge: 33.80378975, error: 1.406687465 },
    { id: '23', velocityUp: 0.000067, velocityDown: 0.000095, charge: 11.3775573, electronCount: 7, electronCharge: 11.26792992, error: 0.963540556 }
  ];

  // 排序功能
  const sortedData = React.useMemo(() => {
    let sortableData = [...oilDropData];
    if (sortConfig.key !== null) {
      sortableData.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableData;
  }, [oilDropData, sortConfig]);



  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // 电荷分布数据
  const chargeDistributionData = {
    labels: ['1e', '2e', '3e', '4e'],
    datasets: [
      {
        label: '油滴数量',
        data: [2, 2, 2, 2],
        backgroundColor: [
          'rgba(54, 162, 235, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
          'rgba(255, 159, 64, 0.8)'
        ]
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    }
  };

  // 误差分析数据
  const errorData = {
    labels: ['空气粘滞系数', '布朗运动', '电场不均匀性', '其他因素'],
    datasets: [
      {
        label: '误差占比 (%)',
        data: [40, 30, 20, 10],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)'
        ]
      }
    ]
  };

  // 初始化逐差法动态演示图
  useEffect(() => {
    const chargeData = [2.82, 9.77, 6.43, 54.67, 76.76, 38.97, 64.48, 25.45, 45.16, 34.29, 11.38];
    const sortedCharges = [...chargeData].sort((a, b) => a - b);
    
    const ctx = document.getElementById('chargeDifferenceChart');
    if (!ctx) return;
    
    // 销毁旧图表实例
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }
    
    // 创建新图表
    chartInstance.current = new ChartJS(ctx, {
      type: 'bar',
      data: {
        labels: sortedCharges.map((charge, index) => `油滴${index + 1}`),
        datasets: [
          {
            label: '电荷量 (×10⁻¹⁹ C)',
            data: sortedCharges,
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 0 // 禁用自动动画，手动控制
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: '电荷量 (×10⁻¹⁹ C)'
            }
          },
          x: {
            title: {
              display: true,
              text: '油滴'
            }
          }
        },
        plugins: {
          legend: {
            display: true,
            position: 'top'
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${context.raw.toFixed(2)}`;
              }
            }
          }
        }
      }
    });
    
    // 动画控制函数
    const animateDifferenceMethod = () => {
      const steps = [];
      // 步骤1: 显示原始电荷条形图
      steps.push(() => {
        chartInstance.current.data.datasets = [
          {
            label: '电荷量 (×10⁻¹⁹ C)',
            data: sortedCharges,
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          }
        ];
        chartInstance.current.update('active');
      });
      
      // 步骤2: 计算并显示差值
      steps.push(() => {
        const differences = [];
        const diffLabels = [];
        for (let i = 1; i < sortedCharges.length; i++) {
          for (let j = 0; j < i; j++) {
            const diff = sortedCharges[i] - sortedCharges[j];
            differences.push(diff);
            diffLabels.push(`油滴${i+1}-油滴${j+1}`);
          }
        }
        
        chartInstance.current.data.labels = diffLabels;
        chartInstance.current.data.datasets = [
          {
            label: '电荷差值 (×10⁻¹⁹ C)',
            data: differences,
            backgroundColor: 'rgba(255, 99, 132, 0.6)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1
          }
        ];
        chartInstance.current.update('active');
      });
      
      // 步骤3: 筛选合理差值
      steps.push(() => {
        const differences = [];
        const diffLabels = [];
        const validDifferences = [];
        const validLabels = [];
        
        for (let i = 1; i < sortedCharges.length; i++) {
          for (let j = 0; j < i; j++) {
            const diff = sortedCharges[i] - sortedCharges[j];
            differences.push(diff);
            diffLabels.push(`油滴${i+1}-油滴${j+1}`);
            
            // 筛选合理差值（这里使用简化的筛选逻辑）
            if (diff > 1 && diff < 3) {
              validDifferences.push(diff);
              validLabels.push(`油滴${i+1}-油滴${j+1}`);
            }
          }
        }
        
        chartInstance.current.data.labels = validLabels;
        chartInstance.current.data.datasets = [
          {
            label: '合理电荷差值 (×10⁻¹⁹ C)',
            data: validDifferences,
            backgroundColor: 'rgba(75, 192, 192, 0.6)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
          }
        ];
        chartInstance.current.update('active');
      });
      
      // 步骤4: 显示元电荷结果
      steps.push(() => {
        const elementaryCharge = 1.6097;
        chartInstance.current.data.labels = ['元电荷'];
        chartInstance.current.data.datasets = [
          {
            label: '元电荷估计值 (×10⁻¹⁹ C)',
            data: [elementaryCharge],
            backgroundColor: 'rgba(153, 102, 255, 0.6)',
            borderColor: 'rgba(153, 102, 255, 1)',
            borderWidth: 2
          }
        ];
        chartInstance.current.update('active');
      });
      
      // 执行动画步骤
      let currentStep = 0;
      const interval = setInterval(() => {
        if (currentStep < steps.length) {
          steps[currentStep]();
          currentStep++;
        } else {
          clearInterval(interval);
        }
      }, 2000); // 每2秒执行一步
      
      return interval;
    };
    
    // 重置函数
    const resetAnimation = () => {
      chartInstance.current.data.labels = sortedCharges.map((charge, index) => `油滴${index + 1}`);
      chartInstance.current.data.datasets = [
        {
          label: '电荷量 (×10⁻¹⁹ C)',
          data: sortedCharges,
          backgroundColor: 'rgba(54, 162, 235, 0.6)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1
        }
      ];
      chartInstance.current.update('active');
    };
    
    // 动画控制变量
     let animationInterval;
     
     // 自动播放动画
     const startAutoPlay = () => {
       // 延迟1秒后自动开始动画，让页面有足够时间加载
       setTimeout(() => {
         if (animationInterval) clearInterval(animationInterval);
         animationInterval = animateDifferenceMethod();
       }, 1000);
     };
     
     // 添加按钮事件监听
     const playBtn = document.getElementById('playAnimation');
     const resetBtn = document.getElementById('resetAnimation');
     
     if (playBtn && resetBtn) {
       playBtn.addEventListener('click', () => {
         if (animationInterval) clearInterval(animationInterval);
         animationInterval = animateDifferenceMethod();
       });
       
       resetBtn.addEventListener('click', () => {
         if (animationInterval) clearInterval(animationInterval);
         resetAnimation();
       });
     }
     
     // 自动开始播放动画
     startAutoPlay();
    
    // 清理函数
    return () => {
      if (animationInterval) clearInterval(animationInterval);
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      if (playBtn) playBtn.removeEventListener('click', () => {});
      if (resetBtn) resetBtn.removeEventListener('click', () => {});
    };
  }, []);
  
  return (
    <div className="chapter5-container">
      <header className="chapter-header">
        <h1>结果分析</h1>
        <p className="chapter-subtitle">实验数据处理与结果展示</p>
      </header>

      {/* 油滴筛选标准 */}
      <section className="filter-criteria-section">
        <h2>油滴筛选标准</h2>
        <div className="filter-criteria-stack">
          <motion.div 
            className="criteria-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>尺寸标准</h3>
            <div className="comparison-images">
              <div className="image-item">
                <p>❌ 不合格油滴</p>
                <video className="video-placeholder" autoPlay loop muted playsInline>
                  <source src="/11月10日 (1)(2).mp4" type="video/mp4" />
                  您的浏览器不支持视频标签
                </video>
                <p>油滴太大运动速度过快</p>
              </div>
              <div className="image-item">
                <p>✅ 合格油滴</p>
                <video className="video-placeholder valid" autoPlay loop muted playsInline>
                  <source src="/11月10日 (1)(3).mp4" type="video/mp4" />
                  您的浏览器不支持视频标签
                </video>
                <p>油滴尺寸适中，运动速度合适</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="criteria-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>运动标准</h3>
            <div className="comparison-images">
              <div className="image-item">
                <p>❌ 异常运动</p>
                <video className="video-placeholder" autoPlay loop muted playsInline>
                  <source src="/11月10日 (1).mp4" type="video/mp4" />
                  您的浏览器不支持视频标签
                </video>
                <p>油滴做布朗运动</p>
              </div>
              <div className="image-item">
                <p>✅ 理想运动</p>
                <video className="video-placeholder valid" autoPlay loop muted playsInline>
                  <source src="/11月10日 (1)(1).mp4" type="video/mp4" />
                  您的浏览器不支持视频标签
                </video>
                <p>油滴做理想运动</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 动态数据表格 */}
      <section className="data-table-section">
        <h2>油滴测量数据</h2>
        
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th onClick={() => requestSort('id')}>
                  油滴ID {sortConfig.key === 'id' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th onClick={() => requestSort('velocityUp')}>
                  上行速度vg(m/s) {sortConfig.key === 'velocityUp' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th onClick={() => requestSort('velocityDown')}>
                  下行速度ve(m/s) {sortConfig.key === 'velocityDown' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th onClick={() => requestSort('charge')}>
                  q(×10⁻¹⁹C) {sortConfig.key === 'charge' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th onClick={() => requestSort('electronCount')}>
                  n {sortConfig.key === 'electronCount' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th onClick={() => requestSort('electronCharge')}>
                  n×e(×10⁻¹⁹C) {sortConfig.key === 'electronCharge' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th onClick={() => requestSort('error')}>
                  误差(%) {sortConfig.key === 'error' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.velocityUp.toFixed(6)}</td>
                  <td>{item.velocityDown.toFixed(6)}</td>
                  <td>{item.charge.toFixed(7)}</td>
                  <td>{item.electronCount}</td>
                  <td>{item.electronCharge.toFixed(7)}</td>
                  <td>{item.error.toFixed(7)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 电荷分布与量子化证明 */}
      <section className="charge-distribution-section">
        <h2>电荷分布与量子化证明</h2>
        <div className="experiment-summary">
          <div className="summary-row">
            <span className="summary-label">输入电压 U (V):</span>
            <span className="summary-value">183</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">初始有效油滴数量：</span>
            <span className="summary-value">12</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">最终合理油滴数量：</span>
            <span className="summary-value">11</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">电压 U (V)：</span>
            <span className="summary-value">183</span>
          </div>
        </div>
        
        {/* 逐差法动态演示图 */}
        <div className="difference-method-demo">
          <h3>逐差法动态演示</h3>
          <div className="chart-container">
            <canvas id="chargeDifferenceChart"></canvas>
          </div>
          <div className="animation-controls">
            <button id="playAnimation">播放演示</button>
            <button id="resetAnimation">重置</button>
          </div>
        </div>
        
        <div className="charge-list">
          <h3>各合理油滴电荷量 q (×10⁻¹⁹ C):</h3>
          <div className="charge-items">
            <div className="charge-item">油滴1: <span className="charge-value">2.82</span></div>
            <div className="charge-item">油滴2: <span className="charge-value">9.77</span></div>
            <div className="charge-item">油滴3: <span className="charge-value">6.43</span></div>
            <div className="charge-item">油滴5: <span className="charge-value">54.67</span></div>
            <div className="charge-item">油滴9: <span className="charge-value">76.76</span></div>
            <div className="charge-item">油滴11: <span className="charge-value">38.97</span></div>
            <div className="charge-item">油滴13: <span className="charge-value">64.48</span></div>
            <div className="charge-item">油滴14: <span className="charge-value">25.45</span></div>
            <div className="charge-item">油滴18: <span className="charge-value">45.16</span></div>
            <div className="charge-item">油滴19: <span className="charge-value">34.29</span></div>
            <div className="charge-item">油滴23: <span className="charge-value">11.38</span></div>
          </div>
        </div>
        
        <div className="charge-difference">
          <div className="summary-row">
            <span className="summary-label">最小合理电荷差值:</span>
            <span className="summary-value">1.61 ×10⁻¹⁹ C</span>
          </div>
        </div>
        
        <div className="conclusion-calculation">
          <h3>使用最小合理差值作为元电荷估计值</h3>
          <div className="summary-row">
            <span className="summary-label">估算元电荷:</span>
            <span className="summary-value">1.6097 ×10⁻¹⁹ C</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">标准元电荷:</span>
            <span className="summary-value">1.602 ×10⁻¹⁹ C</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">相对误差:</span>
            <span className="summary-value">0.48%</span>
          </div>
        </div>
      </section>

      {/* 元电荷计算示例 */}
      <section className="calculation-example-section">
        <h2>让我们以一个油滴为例，一步步算出元电荷</h2>
        <div className="calculation-steps">
          <motion.div 
            className="calculation-step"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>步骤1：获取测量值</h3>
            <p>油滴ID-001：</p>
            <ul>
              <li>平衡电压 U = 421.5 V</li>
              <li>下落距离 d = 1.6 mm</li>
              <li>下落时间 t = 15.3 s</li>
            </ul>
          </motion.div>

          <motion.div 
            className="calculation-step"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3>步骤2：计算速度</h3>
            <p>v = d / t = 1.6 mm / 15.3 s = 0.1046 mm/s</p>
          </motion.div>

          <motion.div 
            className="calculation-step"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>步骤3：计算油滴半径和质量</h3>
            <p>根据斯托克斯定律：</p>
            <p>r = √(9ηv/(2gρ)) ≈ 1.07 μm</p>
            <p>m = (4/3)πr³ρ ≈ 5.28×10⁻¹⁵ kg</p>
          </motion.div>

          <motion.div 
            className="calculation-step"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3>步骤4：计算电荷</h3>
            <p>q = mgd/U ≈ 1.602×10⁻¹⁹ C</p>
          </motion.div>

          <motion.div 
            className="calculation-step"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3>步骤5：确定元电荷</h3>
            <p>这个q值是e的1倍，因此e ≈ q / n = 1.602×10⁻¹⁹ C</p>
          </motion.div>
        </div>
      </section>

      {/* 误差分析 */}
      <section className="error-analysis-section">
        <h2>差值分析</h2>
        <div className="difference-stats">
          <div className="summary-row">
            <span className="summary-label">初始差值对数:</span>
            <span className="summary-value">66</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">最终合理差值对数:</span>
            <span className="summary-value">55</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">最小合理差值:</span>
            <span className="summary-value">1.6097 ×10⁻¹⁹ C</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">最大合理差值:</span>
            <span className="summary-value">73.9437 ×10⁻¹⁹ C</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">合理差值中位数:</span>
            <span className="summary-value">27.8513 ×10⁻¹⁹ C</span>
          </div>
        </div>
      </section>

      <div className="page-navigation">
        <Link to="/" className="nav-button">返回首页</Link>
        <Link to="/chapter4" className="nav-button prev">上一章</Link>
        <Link to="/conclusion" className="nav-button next">结语</Link>
      </div>
    </div>
    );
};

export default Chapter5;