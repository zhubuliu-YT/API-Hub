<div align="center">

# 🚀 API Hub

**A Beautiful, High-Performance, Multi-Provider Large Language Model (LLM) API Proxy & Monetization Platform**

[![Version](https://img.shields.io/badge/version-1.0.0-purple.svg?style=for-the-badge)](https://github.com/zhubuliu-YT/API-Hub/releases)
[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-18%2B-green.svg?style=for-the-badge)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.0-61dafb.svg?style=for-the-badge)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff.svg?style=for-the-badge)](https://vitejs.dev/)

**[ 🇨🇳 简体中文 ](README.md)** | **[ 🇺🇸 English ](README_EN.md)**

---

</div>

## 📖 Table of Contents

- [🌟 Overview](#-overview)
- [🏗️ System Architecture](#️-system-architecture)
- [✨ Key Features](#-key-features)
  - [🤖 1. Multi-Provider & Intelligent Proxy Routing](#-1-multi-provider--intelligent-proxy-routing)
  - [💳 2. Commercial Top-up & Payment Gateways](#-2-commercial-top-up--payment-gateways)
  - [🌟 3. Tiered Subscriptions & Admin Management](#-3-tiered-subscriptions--admin-management)
  - [🎨 4. Sleek Dark UI & Interactive Experience](#-4-sleek-dark-ui--interactive-experience)
- [📂 Project Directory Structure](#-project-directory-structure)
- [🛠️ Quick Start & Deployment Guide](#️-quick-start--deployment-guide)
- [⚙️ Environment Variables Specification](#️-environment-variables-specification)
- [🔌 API Endpoints Reference](#-api-endpoints-reference)
- [❓ Frequently Asked Questions (FAQ)](#-frequently-asked-questions-faq)
- [🗺️ Roadmap](#️-roadmap)
- [📄 License](#-license)

---

## 🌟 Overview

**API Hub** is a one-stop **Large Language Model (LLM) API Proxy, Aggregation & Monetization Platform** engineered for developers, AI startups, and enterprise teams. The platform natively integrates leading AI providers including **Google Gemini (2.0/1.5 Flash)**, **OpenAI (GPT-4o / O3-Mini)**, and **Anthropic (Claude 3.5 Sonnet)**, serving OpenAI-compatible API endpoints for seamless integration with 3rd-party clients.

Built on a decoupled architecture (**React 18 + Vite** frontend and **Node.js Express + SQLite** backend), API Hub features a high-contrast dark aesthetic UI, complete commercial payment gateways (Credit Card / WeChat / Alipay / Crypto USDT), 3-tier subscription management (Free / PRO / VIP), and a Super Admin dashboard.

---

## 🏗️ System Architecture

```mermaid
graph TD
    Client["3rd-Party Clients / Apps (NextChat / LobeChat / Cursor / SDK)"] -->|"OpenAI Format /v1/chat/completions"| Server

    subgraph BackendProxy ["API Hub Backend Proxy (Node.js + Express)"]
        Server["Express API Router"]
        Auth["JWT Authentication & Permission Check"]
        Balancer["Smart Model Resolver & Name Mapper"]
        Proxy["HTTP / HTTPS Proxy Dispatcher"]
        DB[("SQLite Database (users / models / logs / orders)")]
        
        Server --> Auth
        Auth --> Balancer
        Balancer --> DB
        Balancer --> Proxy
    end

    subgraph UpstreamProviders ["AI Upstream Providers"]
        Google["Google Gemini Official API (gemini-2.0-flash / gemini-1.5-flash)"]
        OpenAI["OpenAI Official / Mirrors (gpt-4o / o3-mini)"]
        Claude["Anthropic API (claude-3-5-sonnet)"]
        Custom["Custom 3rd-Party Models"]
    end

    Proxy -->|"With Upstream Key"| Google
    Proxy -->|"With Upstream Key"| OpenAI
    Proxy -->|"With Upstream Key"| Claude
    Proxy -->|"With Upstream Key"| Custom
```

---

## ✨ Key Features

### 🤖 1. Multi-Provider & Intelligent Proxy Routing
- **OpenAI API Compatibility**: Standard `/v1/chat/completions` endpoint compatible with NextChat, LobeChat, TypingMind, Cursor, Cline, etc.
- **Google Gemini Gateway**: Built-in mapping for `gemini-2.0-flash` official OpenAI-compatible endpoints.
- **Proxy Server Support**: Configurable HTTP/HTTPS proxy dispatcher (`undici.ProxyAgent`) to bypass regional network restrictions.
- **Per-Model Routing**: Custom Upstream Endpoint, Upstream Key, and Real Model Name mapping for each individual model.

### 💳 2. Commercial Top-up & Payment Gateways
- **💳 Credit/Debit Cards (Visa/Mastercard)**: 256-bit SSL encrypted high-contrast credit card modal.
- **📱 WeChat Pay / Alipay**: Dynamic QR code generation with mock payment callback support.
- **🪙 Crypto USDT (Web3)**: Multi-network selection (`TRC20`, `ERC20`, `SOL`) with wallet QR & one-click copy address.
- **💰 Account Balance Subscription**: One-click subscription upgrade using accumulated account balance.

### 🌟 3. Tiered Subscriptions & Admin Management
- **3-Tier Subscription**: `Free`, `PRO`, and `VIP` tiers with vibrant UI badges (**`✨ PRO`** / **`✨ VIP`**).
- **👑 Super Admin (Admin Role)**:
  - **Bypass Model Restrictions**: Unlimited access to all premium/paid models without subscription limits.
  - **Admin Control Panel (`/admin`)**: User management, manual balance top-up/deduction, and dynamic model pricing control.

### 🎨 4. Sleek Dark UI & Interactive Experience
- **Model Drawer & Discovery**: Browse 150+ LLMs with context size, pricing, tags, and model bookmarking/following sync.
- **Rankings & Detector**: Real-time model performance leaderboards and live test detectors.
- **Accurate Billing & Logging**: Real-time spending aggregation with floating-point precision protection.

---

## 📂 Project Directory Structure

```text
API-Hub/
├── backend/                  # Backend Proxy & API Service (Node.js + Express + SQLite)
│   ├── server.js             # Main Server Entrance (Proxying, Auth, Billing, Callbacks)
│   ├── db.js                 # SQLite Database Schemas & Initialization
│   ├── package.json          # Backend Dependencies
│   └── .env.example          # Environment Variables Template
│
├── frontend/                 # Frontend Application (React 18 + Vite + Lucide Icons)
│   ├── src/
│   │   ├── components/       # Reusable Modals, Toasts, and UI Controls
│   │   │   ├── CardPaymentModal.jsx     # Credit Card Payment Modal
│   │   │   ├── CryptoPaymentModal.jsx   # Crypto USDT Payment Modal
│   │   │   └── PaymentModal.jsx         # QR & Balance Subscription Modal
│   │   ├── App.jsx           # Main Routes & Dashboard
│   │   ├── ModelDrawer.jsx   # Side Drawer for Model Details
│   │   └── ModelsPage.jsx    # Model Discovery Hub
│   └── vite.config.js        # Vite Build Configuration
│
├── README.md                 # Simplified Chinese Documentation
└── README_EN.md              # English Documentation
```

---

## 🛠️ Quick Start & Deployment Guide

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **NPM**: `v9.0.0` or higher

### 1. Clone Repository
```bash
git clone https://github.com/zhubuliu-YT/API-Hub.git
cd API-Hub
```

### 2. Backend Setup
```bash
cd backend
npm install

# Copy environment variable template
cp .env.example .env

# Edit .env with your API keys and proxy configuration
node server.js
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install

# Start development server
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

---

## ⚙️ Environment Variables Specification

Backend Configuration File: `backend/.env`

```env
# Server Port
PORT=3001

# JWT Secret Key (Change this in production)
JWT_SECRET=your_super_secret_jwt_key_here

# Default Upstream Endpoint (OpenAI Compatible)
UPSTREAM_API_URL=https://generativelanguage.googleapis.com/v1beta/openai/chat/completions

# Default Upstream API Key (e.g. Google Gemini API Key)
UPSTREAM_API_KEY=AIzaSy_YOUR_GEMINI_API_KEY

# Local HTTP/HTTPS Proxy (e.g., v2rayN HTTP Proxy Port 10808)
HTTPS_PROXY=http://127.0.0.1:10808
```

---

## 🔌 API Endpoints Reference

### 1. OpenAI Chat Proxy Endpoint
- **Endpoint**: `POST /v1/chat/completions`
- **Headers**: `Authorization: Bearer <YOUR_API_KEY_OR_JWT>`
- **Payload**: Standard OpenAI Chat Completion Body
  ```json
  {
    "model": "Gemini 3.6 Flash",
    "messages": [
      { "role": "user", "content": "Hello, API Hub!" }
    ],
    "stream": false
  }
  ```

### 2. Account Top-up Endpoint
- **Endpoint**: `POST /api/user/topup`
- **Headers**: `Authorization: Bearer <USER_JWT>`
- **Payload**:
  ```json
  {
    "amount": 50,
    "method": "Credit Card"
  }
  ```

---

## ❓ Frequently Asked Questions (FAQ)

#### Q1: How to connect directly to Google Gemini official API?
Set `UPSTREAM_API_URL` in `backend/.env` to:
`https://generativelanguage.googleapis.com/v1beta/openai/chat/completions`
and provide your Gemini API key in `UPSTREAM_API_KEY`. If running behind local proxies, set `HTTPS_PROXY` accordingly.

#### Q2: How to create a Super Admin account?
Users with `role = 'admin'` in SQLite are granted Super Admin privileges. Alternatively, run `node make_admin.js` to elevate any user account.

---

## 🗺️ Roadmap

- [x] v1.0.0: Gemini / OpenAI channel proxying, 3-tier subscriptions, multi-payment gateways, dark aesthetic UI.
- [ ] v1.1.0: Server-Sent Events (SSE) streaming response enhancements.
- [ ] v1.2.0: Payment SDK hooks plugin system.
- [ ] v2.0.0: Docker & Docker Compose setup scripts.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

<div align="center">
  <sub>Built with ❤️ by zhubuliu-YT</sub>
</div>
