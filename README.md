# 油滴检测系统

这是一个用于油滴检测的视频处理应用前端界面。

## 技术栈

- 前端：React + Vite

## 项目结构

```
anchangzhanshi/
├── src/                  # 前端源码
│   ├── pages/           # 页面组件
│   ├── utils/           # 工具函数
│   ├── App.jsx          # 应用主组件
│   └── ...
├── package.json         # 前端依赖
└── README.md           # 项目说明
```

## 安装和运行

### 前端部分

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

服务将在 http://localhost:3000 运行。

### 后端部分

1. 进入后端目录：
```bash
cd backend
```

2. 安装Python依赖：
```bash
pip install -r requirements.txt
```

3. 安装最终版代码所需的依赖（确保YOLOv8和OpenCV已正确安装）：
```bash
pip install opencv-python ultralytics numpy scikit-learn
```

4. 确保MySQL数据库已安装并运行

5. 修改数据库连接配置（在main.py中）：
```python
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:password@localhost/oil_droplet_system'
```
将`password`替换为你的MySQL密码。

6. 确保YOLOv8模型路径正确：
```python
# 在main.py中检查FINAL_CODE_PATH和模型路径
FINAL_CODE_PATH = 'C:/Users/86138/Desktop/anchangzhanshi/最终版代码.py'
# config中的模型路径
"yolov8_model_path": r"C:\Users\86138\Desktop\ultralytics-main\runs\detect\oil_droplet_train_no_val\weights\best.pt"
```

7. 启动后端服务：
```bash
python main.py
```

## 最终版代码接入说明

系统已完成与"最终版代码.py"的集成，实现了网页端上传视频并调用该代码进行处理的功能。集成方式如下：

1. **后端集成**：
   - 通过subprocess模块异步调用Python脚本
   - 使用配置文件传递参数（视频路径、输出路径、模型路径等）
   - 实时捕获并记录处理日志
   - 更新视频处理状态

2. **前端交互**：
   - 通过VideoProcessing页面上传视频
   - 点击处理按钮开始调用后端API
   - 实时查看处理日志和进度
   - 处理完成后可查看结果视频

3. **配置说明**：
   - 视频路径：通过网页上传，保存在backend/uploads目录
   - 输出路径：保存在backend/results目录
   - YOLOv8模型：使用预训练模型，路径已在代码中配置

## 使用步骤

1. 启动前后端服务
2. 通过浏览器访问前端页面（http://localhost:3000）
3. 登录系统（使用默认账户 13800000000/admin123）
4. 上传视频文件
5. 点击"开始处理"按钮
6. 等待处理完成（可在日志面板查看进度）
7. 查看处理结果视频和分析数据

## 默认账户

系统启动时会自动创建一个默认管理员账户：
- 手机号：13800000000
- 密码：admin123

## API接口

### 用户认证
- POST /api/login - 用户登录
- POST /api/register - 用户注册
- GET /api/logout - 用户登出

### 视频处理
- POST /api/videos/upload - 上传视频
- POST /api/videos/<video_id>/process - 处理视频
- GET /api/videos/<video_id>/status - 获取视频处理状态
- GET /api/videos/<video_id>/logs - 获取视频处理日志
- GET /api/videos/<video_id>/results - 获取处理结果

## 注意事项

1. 确保MySQL服务已启动
2. 前端和后端需要在不同的端口运行
3. 上传的视频文件将保存在backend/uploads目录
4. 处理后的视频将保存在backend/processed目录
5. 数据库表会在后端启动时自动创建

## 开发说明

- 前端使用aipexbase-js进行API调用
- 后端使用Flask框架提供RESTful API
- 数据库操作使用SQLAlchemy ORM
- 用户认证使用JWT令牌
"# ai"  
