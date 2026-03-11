# NAS AI Platform

基于 NAS 的家庭 AI 应用平台

## 技术栈

- **前端**: React 18 + TypeScript + Vite + TailwindCSS + Redux Toolkit
- **后端**: Node.js + Express + SQLite
- **认证**: JWT + bcrypt

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
# 启动前端开发服务器
npm run dev

# 启动后端服务器
npm run server
```

### 构建

```bash
npm run build
```

## 项目结构

```
Project_home01/
├── src/
│   ├── components/     # React 组件
│   ├── pages/          # 页面组件
│   ├── store/          # Redux 状态管理
│   ├── services/       # API 服务
│   ├── hooks/          # 自定义 Hooks
│   ├── router/         # 路由配置
│   ├── types/          # TypeScript 类型
│   ├── config/         # 配置文件
│   ├── models/         # 数据模型
│   ├── controllers/    # 控制器
│   ├── routes/         # 路由
│   ├── middleware/     # 中间件
│   ├── services/       # 业务服务
│   └── utils/          # 工具函数
├── migrations/         # 数据库迁移
├── public/             # 静态资源
└── server.js           # 后端入口
```

## API 文档

详见 [API.md](./API.md)

## 许可证

MIT
