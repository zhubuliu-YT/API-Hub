<div align="center">

# 🚀 API Hub (坨-API站)

**一个高颜值、多运营商通配、高性能的大模型 API 中转聚合与商业计费管理平台**

[![Version](https://img.shields.io/badge/version-1.0.0-purple.svg?style=for-the-badge)](https://github.com/zhubuliu-YT/API-Hub/releases)
[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-18%2B-green.svg?style=for-the-badge)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.0-61dafb.svg?style=for-the-badge)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff.svg?style=for-the-badge)](https://vitejs.dev/)

**[ 🇨🇳 简体中文 ](README.md)** | **[ 🇺🇸 English ](README_EN.md)**

---

</div>

## 📖 目录

- [🌟 项目简介](#-项目简介)
- [🏗️ 系统架构图](#️-系统架构图)
- [✨ 核心功能亮点](#-核心功能亮点)
  - [🤖 1. 多运营商与智能代理中转](#-1-多运营商与智能代理中转)
  - [💳 2. 商业化充值与多元支付 Gateway](#-2-商业化充值与多元支付-gateway)
  - [🌟 3. 灵活的多级订阅与超级管理员](#-3-灵活的多级订阅与超级管理员)
  - [🎨 4. 高颜值极客 UI & 丰富的交互体验](#-4-高颜值极客-ui--丰富的交互体验)
- [📂 项目目录结构](#-项目目录结构)
- [🛠️ 快速开始与部署指南](#️-快速开始与部署指南)
- [⚙️ 配置文件参数说明](#️-配置文件参数说明)
- [🔌 API 核心接口规范](#-api-核心接口规范)
- [❓ 常见问题解答 (FAQ)](#-常见问题解答-faq)
- [🗺️ 路线图 (Roadmap)](#️-路线图-roadmap)
- [📄 开源协议 (License)](#-开源协议-license)

---

## 🌟 项目简介

**API Hub (坨-API站)** 是一套专为开发者、团队及企业打造的一站式 **大模型 API 中转代理、聚合分发与商业运营计费平台**。系统原生整合了 **Google Gemini (2.0/1.5 Flash 等)**、**OpenAI (GPT-4o / O3-Mini)**、**Anthropic (Claude 3.5 Sonnet)** 等国内外主流大模型通道，支持与标准 OpenAI API 格式兼容的任何第三方应用无缝对接。

项目采用前后端分离架构，前端基于 **React 18 + Vite** 构建，配有高清晰度深色极客风 UI；后端基于 **Node.js Express + SQLite**，内置全套商业化计费、多支付渠道（信用卡/微信/支付宝/加密货币USDT）、订阅等级（Free / PRO / VIP）以及超级管理员控制台。

---

## 🏗️ 系统架构图

```mermaid
graph TD
    Client["第三方客户端 / 应用 (NextChat / LobeChat / Cursor / SDK)"] -->|"OpenAI 格式请求 /v1/chat/completions"| Server

    subgraph BackendProxy ["API Hub 后端代理服务 (Node.js + Express)"]
        Server["Express 服务端 API Router"]
        Auth["JWT 鉴权 & 权限校验 verifyModelAccess"]
        Balancer["智能路由与模型名称映射器"]
        Proxy["HTTP / HTTPS Proxy Dispatcher (undici)"]
        DB[("SQLite 数据库 (users / models / logs / orders)")]
        
        Server --> Auth
        Auth --> Balancer
        Balancer --> DB
        Balancer --> Proxy
    end

    subgraph UpstreamProviders ["大模型运营商接口"]
        Google["Google Gemini Official API (gemini-2.0-flash / gemini-1.5-flash)"]
        OpenAI["OpenAI Official / Mirror (gpt-4o / o3-mini)"]
        Claude["Anthropic API (claude-3-5-sonnet)"]
        Custom["自定义第三方模型 API"]
    end

    Proxy -->|"携带 Upstream Key"| Google
    Proxy -->|"携带 Upstream Key"| OpenAI
    Proxy -->|"携带 Upstream Key"| Claude
    Proxy -->|"携带 Upstream Key"| Custom
```

---

## ✨ 核心功能亮点

### 🤖 1. 多运营商与智能代理中转
- **OpenAI 标准兼容**：提供标准 `/v1/chat/completions` 接口，可直接接入 NextChat, LobeChat, TypingMind, Cursor, Cline 等全系列第三方开源客户端。
- **Google Gemini 官方通道桥接**：内置将官方 `gemini-2.0-flash` 自动映射与中转解析的代理层。
- **网络代理支持**：支持配置 HTTP / HTTPS Proxy (`undici.ProxyAgent`) 顺畅穿越网络隔离，直连海外官方 API。
- **自定义模型映射**：后台支持针对不同模型自由配置单独的上游 API Endpoint、Upstream Key 及真实模型标识。

### 💳 2. 商业化充值与多元支付 Gateway
- **💳 信用卡 / 借记卡 (Visa/Mastercard)**：内置 256-bit SSL 高对比度安全扣款弹窗界面。
- **📱 微信支付 / 支付宝**：内置自动生成二维码的扫码支付与异步回调模拟。
- **🪙 加密货币 USDT (Web3)**：支持 `USDT-TRC20` / `USDT-ERC20` / `USDT-SOL` 主网切换、二维码展示及钱包地址一键复制。
- **💰 账户余额一键订阅**：用户充值账户余额后，支持在弹窗中一键扣减余额直接开通 PRO / VIP 订阅。

### 🌟 3. 灵活的多级订阅与超级管理员
- **三级订阅体系**：`Free` (免费版)、`PRO` (专业版)、`VIP` (尊贵版)，导航栏与控制台带炫彩 **`✨ PRO`** / **`✨ VIP`** 尊贵徽章。
- **👑 超级管理员 (Admin) 专属特权**：
  - **免限制全模型通配**：超管账号无视订阅门槛，无限制调用全站任何付费与高级模型。
  - **可视化管理后台 (`/admin`)**：支持管理全站用户、手动调级加减余额、动态配置大模型价格与上游密钥。

### 🎨 4. 高颜值极客 UI & 丰富的交互体验
- **模型探索与侧边抽屉 (Model Drawer)**：直观展示全站 150+ 大模型列表、上下文窗口大小、价格与类型标签；支持关注/收藏模型并跨组件同步。
- **排行榜 (Rankings) & 模型检测器 (Detector)**：实时排行榜及大模型测试检测页面。
- **精准计费与实时统计**：实时统计用户 Token 消耗与订阅支出，规避浮点数精度误差。

---

## 📂 项目目录结构

```text
API-Hub/
├── backend/                  # 后端代理与 API 服务 (Node.js + Express + SQLite)
│   ├── server.js             # 主服务端入口 (代理转发, 鉴权, 计费, 支付回调)
│   ├── db.js                 # 数据库初始化与模型表结构
│   ├── package.json          # 后端依赖配置
│   └── .env.example          # 后端环境变量配置模板
│
├── frontend/                 # 前端应用 (React 18 + Vite + Lucide Icons)
│   ├── src/
│   │   ├── components/       # 支付弹窗、Toast 通知、按钮等公共组件
│   │   │   ├── CardPaymentModal.jsx     # 信用卡支付弹窗
│   │   │   ├── CryptoPaymentModal.jsx   # 加密货币 USDT 支付弹窗
│   │   │   └── PaymentModal.jsx         # 扫码付与余额订阅弹窗
│   │   ├── App.jsx           # 主路由与控制台 (Dashboard)
│   │   ├── ModelDrawer.jsx   # 侧边模型详情抽屉
│   │   └── ModelsPage.jsx    # 模型探索中心
│   └── vite.config.js        # Vite 构建配置
│
├── README.md                 # 简体中文说明文档
└── README_EN.md              # English Documentation
```

---

## 🛠️ 快速开始与部署指南

### 环境要求
- **Node.js**: `v18.0.0` 或更高版本
- **NPM**: `v9.0.0` 或更高版本

### 1. 克隆项目仓库
```bash
git clone https://github.com/zhubuliu-YT/API-Hub.git
cd API-Hub
```

### 2. 配置与启动后端 (Backend)
```bash
cd backend
npm install

# 复制环境变量模板
cp .env.example .env

# 编辑 .env 配置你的 API Key 与网络代理
# 启动后端服务 (默认端口 3001)
node server.js
```

### 3. 配置与启动前端 (Frontend)
```bash
cd ../frontend
npm install

# 启动前端开发服务器 (默认端口 5173)
npm run dev
```

打开浏览器访问 `http://localhost:5173` 即可使用系统！

---

## ⚙️ 配置文件参数说明

后端配置文件路径：`backend/.env`

```env
# 端口设置
PORT=3001

# JWT 鉴权密钥 (生产环境请务必修改为强随机字符串)
JWT_SECRET=your_super_secret_jwt_key_here

# 默认上游 API 地址 (兼容 OpenAI 格式)
UPSTREAM_API_URL=https://generativelanguage.googleapis.com/v1beta/openai/chat/completions

# 默认上游 API 密钥 (例如 Google Gemini API Key)
UPSTREAM_API_KEY=AIzaSy_YOUR_GEMINI_API_KEY

# HTTP/HTTPS 本地代理地址 (例如 v2rayN 代理端口 10808，若部署于海外服务器可留空)
HTTPS_PROXY=http://127.0.0.1:10808
```

---

## 🔌 API 核心接口规范

### 1. OpenAI 代理中转接口
- **路径**: `POST /v1/chat/completions`
- **请求头**: `Authorization: Bearer <YOUR_API_KEY_OR_JWT>`
- **请求体**: 遵循 OpenAI 标准格式
  ```json
  {
    "model": "Gemini 3.6 Flash",
    "messages": [
      { "role": "user", "content": "Hello, AI Hub!" }
    ],
    "stream": false
  }
  ```

### 2. 用户充值接口
- **路径**: `POST /api/user/topup`
- **请求头**: `Authorization: Bearer <USER_JWT>`
- **请求体**:
  ```json
  {
    "amount": 50,
    "method": "信用卡"
  }
  ```

### 3. 余额一键订阅接口
- **路径**: `POST /api/user/subscribe-with-balance`
- **请求头**: `Authorization: Bearer <USER_JWT>`
- **请求体**:
  ```json
  {
    "tier": "pro"
  }
  ```

---

## ❓ 常见问题解答 (FAQ)

#### Q1: 如何配置直连 Google Gemini API？
在 `backend/.env` 中将 `UPSTREAM_API_URL` 设置为：
`https://generativelanguage.googleapis.com/v1beta/openai/chat/completions`
并在 `UPSTREAM_API_KEY` 中填写在 Google AI Studio 申请的 API Key 即可。在国内本地环境下，请同时将 `HTTPS_PROXY` 设置为本地梯子端口（例如 `http://127.0.0.1:10808`）。

#### Q2: 超级管理员账号如何获取？
系统初始化时，使用 `role = 'admin'` 的用户即可识别为超级管理员；或者运行脚本 `node make_admin.js` 一键提权指定用户。

#### Q3: 如何防范 API 密钥泄漏？
项目仓库内置了完整的 `.gitignore` 文件，`backend/.env` 与 SQLite 数据库文件不会被提交到代码仓库。

---

## 🗺️ 路线图 (Roadmap)

- [x] v1.0.0: 支持 Gemini / OpenAI 通道中转、三级订阅、多种充值支付网关、高清深色 UI。
- [ ] v1.1.0: 增加多轮对话流式 Response (`text/event-stream` SSE) 增强。
- [ ] v1.2.0: 支持更多第三方支付 SDK Hook 插件。
- [ ] v2.0.0: 引入 Docker & Docker Compose 一键部署脚本。

---

## 📄 开源协议 (License)

本项目采用 [MIT License](LICENSE) 协议开源。

<div align="center">
  <sub>Built with ❤️ by zhubuliu-YT</sub>
</div>
