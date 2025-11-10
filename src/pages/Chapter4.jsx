import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Chapter4.css';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import oilDropImage from '../utils/微信图片_20251109205940_677_92.png';
import yolov8Image from '../utils/yolov8-arch-p.jpg';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Chapter4 = () => {
  // 模块1：数据标注体验
  const [annotations, setAnnotations] = useState([]);
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [currentBox, setCurrentBox] = useState(null);
  const imageRef = useRef(null);
  const [isLongPress, setIsLongPress] = useState(false);
  const longPressTimerRef = useRef(null);

  // 油滴图片已通过导入获取

  // 处理鼠标按下事件（开始长按检测）
  const handleMouseDown = (e) => {
    // 清除之前的定时器
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
    }
    
    // 设置长按定时器（500ms）
    longPressTimerRef.current = setTimeout(() => {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      setIsLongPress(true);
      setIsDrawing(true);
      setStartPos({ x, y });
      setCurrentBox({ x, y, width: 0, height: 0 });
    }, 500);
  };

  // 处理鼠标移动事件（绘制框选区域）
  const handleMouseMove = (e) => {
    if (isDrawing && isLongPress) {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const box = {
        x: Math.min(startPos.x, x),
        y: Math.min(startPos.y, y),
        width: Math.abs(x - startPos.x),
        height: Math.abs(y - startPos.y)
      };
      
      setCurrentBox(box);
    }
  };

  // 处理鼠标释放事件（完成框选）
  const handleMouseUp = () => {
    // 清除长按定时器
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    
    // 如果正在绘制且长按有效
    if (isDrawing && isLongPress && currentBox) {
      // 只添加有效的框选（宽度和高度都大于5px）
      if (currentBox.width > 5 && currentBox.height > 5) {
        setAnnotations([...annotations, { ...currentBox, id: Date.now() }]);
      }
      
      setIsDrawing(false);
      setIsLongPress(false);
      setCurrentBox(null);
    } else {
      // 普通点击，不执行任何操作
      setIsLongPress(false);
    }
  };

  // 处理鼠标离开画布事件
  const handleMouseLeave = () => {
    handleMouseUp();
  };

  const generateAnnotationFile = () => {
    const annotationData = {
      image: '微信图片_20251109205940_677_92.png',
      annotations: annotations.map(a => ({
        id: a.id,
        class: 'oil_drop',
        bbox: [a.x, a.y, a.width, a.height]
      }))
    };
    return JSON.stringify(annotationData, null, 2);
  };

  // 模块2：模型训练可视化
  const [trainingEpoch, setTrainingEpoch] = useState(0);
  const maxEpochs = 10;

  // 根据训练轮次生成模拟数据
  const generateModelData = () => {
    const precision = [];
    const recall = [];
    const loss = [];

    for (let i = 0; i <= maxEpochs; i++) {
      if (i <= trainingEpoch) {
        precision.push(0.3 + (0.9 - 0.3) * (i / maxEpochs));
        recall.push(0.2 + (0.85 - 0.2) * (i / maxEpochs));
        loss.push(1.5 - 1.3 * (i / maxEpochs));
      } else {
        precision.push(null);
        recall.push(null);
        loss.push(null);
      }
    }

    return { precision, recall, loss };
  };

  const modelData = generateModelData();

  const modelChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        title: {
          display: true,
          text: '训练轮次 (Epoch)'
        }
      },
      y: {
        min: 0,
        max: 2
      }
    }
  };

  const precisionRecallData = {
    labels: Array.from({ length: maxEpochs + 1 }, (_, i) => i),
    datasets: [
      {
        label: '精确率 (Precision)',
        data: modelData.precision,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1
      },
      {
        label: '召回率 (Recall)',
        data: modelData.recall,
        borderColor: 'rgb(153, 102, 255)',
        backgroundColor: 'rgba(153, 102, 255, 0.2)',
        tension: 0.1
      }
    ]
  };

  const lossData = {
    labels: Array.from({ length: maxEpochs + 1 }, (_, i) => i),
    datasets: [
      {
        label: '损失值 (Loss)',
        data: modelData.loss,
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        tension: 0.1
      }
    ]
  };



  return (
    <div className="chapter4-container">
      <header className="chapter-header">
        <h1>AI应用</h1>
        <p className="chapter-subtitle">人工智能在实验中的创新应用</p>
      </header>

      {/* YOLOv8 AI知识 */}
      <div className="yolo-ai-brief">
        <h3>YOLOv8 AI要点</h3>
        
        <div className="ai-point">
          <span className="point-number">1</span>
          <h4>自主学习</h4>
          <p>自动从数据中学习油滴特征，无需人工规则</p>
        </div>
        
        <div className="ai-point">
          <span className="point-number">2</span>
          <h4>三大技术</h4>
          <p>CNN特征提取 + 监督学习优化 + 多尺度检测</p>
        </div>
        
        <div className="ai-point">
          <span className="point-number">3</span>
          <h4>核心优势</h4>
          <p>实时(8ms/帧)、准确、抗干扰</p>
        </div>
        
        {/* 动态示意图 */}
        <div className="diagram-container">
          <img 
            src={yolov8Image} 
            alt="YOLOv8 CNN结构示意图" 
            className="diagram-image"
          />
        </div>
      </div>

      {/* 模块1：数据的诞生 */}
      <section className="annotation-module">
        <h2>数据标注体验</h2>
        <div className="annotation-container">
          <div className="annotation-canvas-container">
            <img 
              ref={imageRef}
              src={oilDropImage} 
              alt="油滴图像" 
              className="annotation-image"
              onLoad={() => {
                // 图片加载完成后调整canvas大小
                if (canvasRef.current && imageRef.current) {
                  canvasRef.current.width = imageRef.current.width;
                  canvasRef.current.height = imageRef.current.height;
                }
              }}
            />
            <canvas
              ref={canvasRef}
              className="annotation-canvas"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseLeave}
            ></canvas>
            {annotations.map(anno => (
              <div
                key={anno.id}
                className="annotation-box"
                style={{
                  left: `${anno.x}px`,
                  top: `${anno.y}px`,
                  width: `${anno.width}px`,
                  height: `${anno.height}px`
                }}
              ></div>
            ))}
            {/* 当前正在绘制的框 */}
            {currentBox && (
              <div
                className="current-box"
                style={{
                  left: `${currentBox.x}px`,
                  top: `${currentBox.y}px`,
                  width: `${currentBox.width}px`,
                  height: `${currentBox.height}px`
                }}
              ></div>
            )}
          </div>
          
          <div className="annotation-controls">
            <p>请长按鼠标并拖拽，在图中框选油滴。</p>
            <p>已标注: {annotations.length} 个油滴</p>
            <button 
              onClick={() => setAnnotations([])}
              className="clear-button"
            >
              清空标注
            </button>
            <button 
              onClick={() => {
                const fileContent = generateAnnotationFile();
                alert(`标注文件内容:\n${fileContent}`);
              }}
              className="generate-button"
            >
              生成标注文件
            </button>
          </div>
        </div>
      </section>

      {/* 模块2：模型的成长 */}
      <section className="training-module">
        <h2>模型训练可视化</h2>
        <div className="training-container">
          <div className="epoch-control">
            <label>训练轮次: {trainingEpoch}/{maxEpochs}</label>
            <input
              type="range"
              min="0"
              max={maxEpochs}
              value={trainingEpoch}
              onChange={(e) => setTrainingEpoch(Number(e.target.value))}
            />
          </div>
          
          <div className="charts-grid">
            <div className="chart-item">
              <h3>精度-召回率曲线</h3>
              <div className="chart-wrapper">
                <Line data={precisionRecallData} options={modelChartOptions} />
              </div>
            </div>
            
            <div className="chart-item">
              <h3>损失函数下降图</h3>
              <div className="chart-wrapper">
                <Line data={lossData} options={modelChartOptions} />
              </div>
            </div>
          </div>
          
          <div className="model-explanation">
            <p>
              {trainingEpoch > 0 && trainingEpoch < maxEpochs && "随着训练的进行，模型逐渐学会区分油滴和噪点；"}
              {trainingEpoch === maxEpochs && "训练完成！模型已经能够准确识别油滴。"}
            </p>
          </div>
        </div>
      </section>



      <div className="page-navigation">
        <Link to="/" className="nav-button">返回首页</Link>
        <Link to="/chapter3" className="nav-button prev">上一章</Link>
        <Link to="/video-processing" className="nav-button next">下一章</Link>
      </div>
    </div>
    );
};

export default Chapter4;