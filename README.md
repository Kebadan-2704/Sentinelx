<div align="center">

# 🛡️ SentinelX — AIoT Industrial Worker Safety Platform

**Real-time wearable hazard telemetry, ECATF predictive confidence analytics, incident replay, and Firebase mission control.**

![React](https://img.shields.io/badge/React_19-161B22?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-161B22?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Vite](https://img.shields.io/badge/Vite-161B22?style=for-the-badge&logo=vite&logoColor=646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-161B22?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4)
![Firebase](https://img.shields.io/badge/Firebase_RTDB-161B22?style=for-the-badge&logo=firebase&logoColor=FFCA28)
![Zustand](https://img.shields.io/badge/Zustand-161B22?style=for-the-badge&logoColor=FFFFFF)

</div>

---

## Overview

**SentinelX** combines a compact **ESP32-C3 wearable safety unit** with a **real-time React + TypeScript monitoring dashboard** backed by Firebase Realtime Database. It is designed to protect industrial workers in noisy environments where stationary alarms fall short—combining multi-gas sensing, physiological vitals, dual audible/haptic alerts, and predictive analytics.

> Full hardware and project documentation is included in [`UPDATED AIoT-Based Predictive Gas Monitoring for Industrial Safety.pdf`](./UPDATED%20AIoT-Based%20Predictive%20Gas%20Monitoring%20for%20Industrial%20Safety.pdf).

---

## System Architecture

```text
Wearable Unit (ESP32-C3 + 3.7V Li-Po / TP4056)
  ├── Multichannel Gas Sensing (CO · NO₂ · VOC · ETH / NH₃)
  ├── Physiological & Motion Telemetry (Heart Rate · SpO₂ · Accelerometer)
  └── Dual Local Alerts (0.96" SSD1306 OLED · Buzzer · Vibration Motor)
         │
         ▼  Wi-Fi Telemetry Stream
Firebase Realtime Database & Auth (Role-Based Access)
         │
         ▼  useFirebaseSubscriptions → Zustand Stores
SentinelX Web Dashboard (React · TypeScript · Recharts)
```

---

## Key Modules (`src/pages/`)

| Module | Route | Capabilities |
|:--|:--|:--|
| **Mission Control** | `/app` | Live environmental (`CO`, `NO2`, `VOC`, `ETH`, `aqiScore`) and physiological (`heartRate`, `spO2`, `accelMagnitude`) overview with active alert banners |
| **Live Monitoring** | `/app/monitoring` | Multi-channel `Recharts` time-series graphs across `1m`, `5m`, `15m`, and `1h` windows with dynamic safety limit overlays |
| **Intelligence (ECATF)** | `/app/intelligence` | **Adaptive Predictive Scoring (`APS`)**, **Confidence Engine** (`c_final = c_ekf × d_cross × health_spo2 × (1 - l_penalty)`), and **Toxic Load (`t_load`)** status tracking |
| **Incident Replay** | `/app/replay` | Alert-centered historical playback (`-5 min` to `+1 min` window) with adjustable playback speed |
| **Threshold Control** | `/app/thresholds` | Admin-gated dynamic gas limit updates with Firebase audit changelog (`ThresholdChangeLog`) |
| **Alerts & Devices** | `/app/alerts`, `/app/devices` | Alert feed acknowledgment workflow and hardware diagnostics (`uptime`, `freeHeap`, `wifiRSSI`, `firmware`) |
| **Reports** | `/app/reports` | Daily Safety, Weekly Hazard, Device Health, and Exposure CSV exports |

Role-based access (`admin`, `supervisor`, `viewer`, `demo`) is enforced through `ProtectedRoute` and `useAuthStore`.

---

## Project Structure

```text
src/
├── components/
│   ├── auth/        # Role-protected routing
│   ├── charts/      # Recharts TrendChart components
│   ├── layout/      # AppLayout, Sidebar, Topbar
│   └── ui/          # RiskGauge, StatCard, AlertBanner, Skeletons
├── firebase/        # Firebase initialization
├── hooks/           # useFirebaseSubscriptions
├── pages/
│   ├── public/      # LandingPage
│   ├── auth/        # LoginPage
│   └── app/         # Overview, LiveMonitoring, Intelligence, IncidentReplay, ThresholdControl, Reports
├── services/        # Telemetry, Alert, Device, Threshold, Auth, Report services
├── stores/          # Zustand stores (useTelemetryStore, useAuthStore, useAppStore)
└── types/           # Core telemetry, alert, debug & threshold interfaces
```

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure Firebase environment variables
cp .env.example .env

# 3. Start development server
npm run dev

# 4. Type-check and build for production
npm run build
```

---

<div align="center">
Built by <a href="https://github.com/Kebadan-2704">Keba Daniel J</a> · <a href="https://keba-2704.vercel.app/">Portfolio</a>
</div>
