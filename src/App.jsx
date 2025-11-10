import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
// 导入所有章节页面
import Home from './pages/Home';
import Chapter2 from './pages/Chapter2';
import Chapter3 from './pages/Chapter3';
import Chapter4 from './pages/Chapter4';
import Chapter5 from './pages/Chapter5';
import Conclusion from './pages/Conclusion';
import OilDropletSystem from './pages/OilDropletSystem';
import VideoProcessing from './pages/VideoProcessing';
// 导入api客户端
import { videoProcessingAPI, authAPI } from './utils/api';

// 导出api相关内容供页面使用
export { videoProcessingAPI, authAPI };

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chapter2" element={<Chapter2 />} />
          <Route path="/chapter3" element={<Chapter3 />} />
          <Route path="/chapter4" element={<Chapter4 />} />
          <Route path="/video-processing" element={<VideoProcessing />} />
          <Route path="/chapter5" element={<Chapter5 />} />          
          <Route path="/conclusion" element={<Conclusion />} />
          <Route path="/oil-droplet-system" element={<OilDropletSystem />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
