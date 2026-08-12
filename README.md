<div align="center">

# 🚀 API Hub (坨-API站)

**一个高颜值、多运营商通配、高性能的大模型 API 中转聚合与计费管理平台**
<br />
**A Beautiful, High-Performance, Multi-Provider Large Language Model (LLM) API Proxy & Billing Hub**

[![Version](https://img.shields.io/badge/version-1.0.0-purple.svg?style=for-the-badge)](https://github.com/zhubuliu-YT/API-Hub/releases)
[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-18%2B-green.svg?style=for-the-badge)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.0-61dafb.svg?style=for-the-badge)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff.svg?style=for-the-badge)](https://vitejs.dev/)

[中文文档](#-中文文档) | [English Documentation](#-english-documentation)

---

</div>

<a name="-中文文档"></a>
## 📖 中文文档

### 🌟 项目简介

**API Hub** 是一套专为开发者、团队及企业打造的一站式 **大模型 API 中转代理与运营计费平台**。系统原生整合了 **Google Gemini (2.0/1.5 Flash 等)**、**OpenAI (GPT-4o / O3-Mini)**、**Anthropic (Claude 3.5 Sonnet)** 等国内外主流大模型通道，支持 OpenAI 标准兼容接口无缝对接第三方应用。

项目采用前后端分离架构，配备高高清深色极客风 UI，内置了全套商业化计费、多支付渠道（信用卡/微信/支付宝/加密货币USDT）、订阅等级（Free / PRO / VIP）以及超级管理员控制台。

---

### ✨ 核心功能亮点

#### 🤖 1. 多运营商与智能代理中转
- **OpenAI 标准兼容**：提供标准 `/v1/chat/completions` 接口，可直接接入 NextChat, LobeChat, TypingMind, Cursor, Cline 等全系列第三方开源客户端。
- **Google Gemini 官方通道桥接**：内置将官方 `gemini-2.0-flash` 自动映射与中转解析的代理层。
- **网络代理支持**：支持配置 HTTP / HTTPS Proxy (`undici.ProxyAgent`) 顺畅穿越网络墙壁，直连海外官方 API。
- **自定义模型映射**：后台支持针对不同模型自由配置单独的上游 API Endpoint、Upstream Key 及真实模型标识。

#### 💳 2. 商业化充值与多元支付 Gateway
- **💳 信用卡 / 借记卡 (Visa/Mastercard)**：内置 256-bit SSL 高对比度安全扣款弹窗界面。
- **📱 微信支付 / 支付宝**：内置自动生成二维码的扫码支付与异步回调模拟。
- **🪙 加密货币 USDT (Web3)**：支持 `USDT-TRC20` / `USDT-ERC20` / `USDT-SOL` 主网切换、二维码展示及钱包地址一键复制。
- **💰 账户余额一键订阅**：用户充值账户余额后，支持在弹窗中一键扣减余额直接开通 PRO / VIP 订阅。

#### 🌟 3. 灵活的多级订阅与超级管理员
- **三级订阅体系**：`Free` (免费版)、`PRO` (专业版)、`VIP` (尊贵版)，导航栏与控制台带炫彩 **`✨ PRO`** / **`✨ VIP`** 尊贵徽章。
- **👑 超级管理员 (Admin) 专属特权**：
  - **免限制全模型通配**：超管账号无视订阅门槛，无限制调用全站任何付费与高级模型。
  - **可视化管理后台 (`/admin`)**：支持管理全站用户、手动调级加减余额、动态配置大模型价格与上游密钥。

#### 🎨 4. 高颜值极客 UI & 丰富的交互体验
- **模型探索与侧边抽屉 (Model Drawer)**：直观展示全站 150+ 大模型列表、上下文窗口大小、价格与类型标签；支持关注/收藏模型并跨组件同步。
- **排行榜 (Rankings) & 模型检测器 (Detector)**：实时排行榜及大模型测试检测页面。
- **精准计费与实时统计**：实时统计用户 Token 消耗与订阅支出，规避浮点数精度误差。

---

### 📂 项目目录结构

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
└── README.md                 # 项目说明文档
```

---

### 🛠️ 快速开始与部署指南

#### 环境要求
- **Node.js**: `v18.0.0` 或更高版本
- **NPM**: `v9.0.0` 或更高版本

#### 1. 克隆项目仓库
```bash
git clone https://github.com/zhubuliu-YT/API-Hub.git
cd API-Hub
```

#### 2. 配置与启动后端 (Backend)
```bash
cd backend
npm install

# 复制环境变量模板
cp .env.example .env

# 编辑 .env 配置你的 API Key 与网络代理
# 启动后端服务 (默认端口 3001)
node server.js
```

`.env` 配置文件说明：
```env
PORT=3001
JWT_SECRET=your_jwt_secret_key
UPSTREAM_API_URL=https://generativelanguage.googleapis.com/v1beta/openai/chat/completions
UPSTREAM_API_KEY=AIzaSy_YOUR_GEMINI_API_KEY
HTTPS_PROXY=http://127.0.0.1:10808   # 本地 HTTP/HTTPS 代理地址 (无代理可留空)
```

#### 3. 配置与启动前端 (Frontend)
```bash
cd ../frontend
npm install

# 启动前端开发服务器 (默认端口 5173)
npm run dev
```

打开浏览器访问 `http://localhost:5173` 即可使用系统！

---

<a name="-english-documentation"></a>
## 📖 English Documentation

### 🌟 Introduction

**API Hub** is a one-stop **Large Language Model (LLM) API Proxy & Monetization Hub** designed for developers, teams, and enterprises. It seamlessly integrates mainstream AI providers including **Google Gemini (2.0/1.5 Flash)**, **OpenAI (GPT-4o / O3-Mini)**, and **Anthropic (Claude 3.5 Sonnet)**, serving OpenAI-compatible API endpoints for any 3rd-party client.

Built with a decoupled Architecture (React 18 + Node.js Express), API Hub features a high-contrast dark aesthetic UI, complete monetization gateway (Credit Card / WeChat / Alipay / Crypto USDT), 3-tier subscription system (Free / PRO / VIP), and a comprehensive Super Admin dashboard.

---

### ✨ Features Highlights

#### 🤖 1. Multi-Provider & Intelligent Proxy Routing
- **OpenAI API Compatibility**: Standard `/v1/chat/completions` endpoint compatible with NextChat, LobeChat, TypingMind, Cursor, Cline, etc.
- **Google Gemini Gateway**: Built-in mapping for `gemini-2.0-flash` official OpenAI-compatible endpoints.
- **Proxy Server Support**: Configurable HTTP/HTTPS proxy dispatcher (`undici.ProxyAgent`) to bypass regional network restrictions.
- **Per-Model Routing**: Custom Upstream Endpoint, Upstream Key, and Real Model Name mapping for each individual model.

#### 💳 2. Commercial Top-up & Payment Gateways
- **💳 Credit/Debit Cards (Visa/Mastercard)**: 256-bit SSL encrypted high-contrast credit card modal.
- **📱 WeChat Pay / Alipay**: Dynamic QR code generation with mock payment callback support.
- **🪙 Crypto USDT (Web3)**: Multi-network selection (`TRC20`, `ERC20`, `SOL`) with wallet QR & one-click copy address.
- **💰 Account Balance Subscription**: One-click subscription upgrade using accumulated account balance.

#### 🌟 3. Tiered Subscriptions & Admin Management
- **3-Tier Subscription**: `Free`, `PRO`, and `VIP` tiers with vibrant UI badges (**`✨ PRO`** / **`✨ VIP`**).
- **👑 Super Admin (Admin Role)**:
  - **Bypass Model Restrictions**: Unlimited access to all premium/paid models without subscription limits.
  - **Admin Control Panel (`/admin`)**: User management, manual balance top-up/deduction, and dynamic model pricing control.

#### 🎨 4. Sleek UI & Interactive Experience
- **Model Drawer & Discovery**: Browse 150+ LLMs with context size, pricing, tags, and model bookmarking/following sync.
- **Rankings & Detector**: Real-time model performance leaderboards and live test detectors.
- **Accurate Billing & Logging**: Real-time spending aggregation with floating-point precision protection.

---

### 🛠️ Quick Start

#### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **NPM**: `v9.0.0` or higher

#### 1. Clone Repository
```bash
git clone https://github.com/zhubuliu-YT/API-Hub.git
cd API-Hub
```

#### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your API keys and proxy configuration
node server.js
```

#### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

---

### 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
  <sub>Built with ❤️ by zhubuliu-YT</sub>
</div>
