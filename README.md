# 🌿 BIOAIR — Cleaner Air. Greener Tomorrow.

> **An intelligent monitoring and analytics platform for scalable moss-and-algae biological air filtration systems.**

[![Status](https://img.shields.io/badge/System_Status-Online_%26_Filtering-10B981?style=for-the-badge&logo=leaf)](http://localhost:8000)
[![Interface](https://img.shields.io/badge/UI-Dark_Futuristic_Glassmorphism-06B6D4?style=for-the-badge)](http://localhost:8000)
[![Sensors](https://img.shields.io/badge/IoT-MQ135_%7C_DHT11_%7C_Water-14B8A6?style=for-the-badge)](http://localhost:8000)

---

## 📖 Overview

**BIOAIR** combines biotechnology, IoT sensors, and environmental data science into an enterprise-grade environmental monitoring platform. Built for modern urban biophilic infrastructure, BIOAIR tracks the real-time purification performance of active moss and microalgae vertical filtration walls deployed across metropolitan hotspots.

---

## ✨ Features & Screens

### 1. 🏠 Main Executive Dashboard
* **Dynamic KPI Metrics**:
  * **City Average AQI**: Real-time atmospheric AQI with 24h delta comparison (▲ 12%).
  * **Post-Filtration AQI**: Microclimate AQI after biological pass-through (▼ 34% drop).
  * **Active Biofilter Units**: Operational status of deployed units across city sectors (e.g., 5 / 6 active).
  * **CO₂ Sequestration**: Daily estimated biological absorption (kg of CO₂ equivalent).
* **Air Quality Comparison Line Chart**: Polished dual-stream visualization comparing pre-filter and post-filter AQI curves across 24-hour cycles.
* **Biofilter Health Indicator**: Live ring gauge evaluating moss hydration, moisture saturation, humidity, ambient temperature, and active algae culture density.
* **Before vs. After Dual Gauges**: Instant visual delta demonstrating a **34.2% net improvement** in air quality.

### 2. ✦ Live Sensor Data
* **Real-Time Data Streaming**: Emulated high-frequency telemetry stream simulating live IoT gateway updates (ESP32 / Arduino nodes).
* **Instant Parameter Ticker**: Live AQI Before/After, Temperature (°C), Humidity (%), Reservoir Water Level (%), and photosynthetic vitality metrics.

### 3. 📍 Deployment Map
* **Urban Grid (Bengaluru Focus)**: Geolocation mapping covering critical transit corridors:
  * HSR Layout, Indiranagar, Hebbal, Marathahalli, Electronic City, JP Nagar, BTM Layout, and Jayanagar.
* **Status-Coded Geopins**: Glowing status indicators (🟢 Healthy, 🟡 Attention / Moderate, 🔴 Critical).
* **Interactive Unit Selector**: Clicking a unit card or map pin focuses the target installation with live AQI status cards.

### 4. ⚙ Unit Details (Deep Dive: Unit 03 — Hebbal)
* **Photorealistic Biofilter Visualization**: High-resolution rendering of urban roadside vertical moss & algae filter modules.
* **Telemetry Diagnostics**: Granular readouts of inlet AQI (178), outlet AQI (124), core temperature (26.8°C), and water reservoir capacity (52%).
* **Smart Bio-Recommendation**: Automated algorithmic advisory (e.g., automated misting recommendation when hydration drops below optimal thresholds).

### 5. 📊 Environmental Analytics
* **Longitudinal Trends**: Switchable historical perspectives (**7D**, **30D**, **3M**, **1Y**).
* **Pollutant Reduction Breakdown**:
  * PM2.5: **-58%**
  * PM10: **-52%**
  * NO₂: **-41%**
  * SO₂: **-37%**
* **Fleet Efficiency Growth**: Multi-day filtration performance and carbon sequestration volume metrics.

### 6. ⚠ Alerts & Notifications
* Prioritized event log featuring severity-based badges (Critical, Warning, Normal).
* Direct operational triggers (e.g., moisture deficit warnings, sensor calibration notifications, sudden AQI spikes).

### 7. ⚙ System Configuration & Hardware Settings
* Configurable alert thresholds for AQI limits, ideal humidity bands (60–80%), and temperature ranges.
* Live diagnostic connectivity status for **MQ gas sensors**, **DHT11 humidity/temperature sensors**, and **ultrasonic water level transducers**.

---

## 🎨 Design System & Aesthetics

| Design Element | Specification | Rationale |
| :--- | :--- | :--- |
| **Theme** | Deep Navy / Near-Black (`#06090D`, `#0A0F16`) | Provides high contrast and dark mode clarity |
| **Primary Accent** | Emerald Green (`#10B981`) | Reflects vitality, healthy biological filtration |
| **Secondary Accents** | Teal (`#14B8A6`) & Cyan (`#06B6D4`) | Communicates clean airflow, water circulation |
| **Alert Palette** | Amber (`#F59E0B`) & Crimson (`#EF4444`) | Immediate visibility for thresholds requiring action |
| **Surfaces** | Glassmorphism (`backdrop-filter: blur(12px)`) | Modern, lightweight, translucent enterprise aesthetic |
| **Typography** | Inter (Google Fonts) | Clean, geometric sans-serif for high legibility |

---

## 🚀 Getting Started

### Prerequisites
* Any modern web browser (Chrome, Edge, Safari, Firefox).
* Optional: Python 3 for serving locally.

### Running Locally

1. **Navigate to the web app directory:**
   ```bash
   cd bioair
   ```

2. **Start the local HTTP server:**
   ```bash
   python3 -m http.server 8000
   ```

3. **Open the application:**
   Navigate to [http://localhost:8000](http://localhost:8000) in your browser.

> *Note: You can also directly double-click [bioair/index.html](file:///Users/saitriveni/MOSS%20PROJECT/bioair/index.html) to open the dashboard locally.*

---

## 📁 Project Structure

```
MOSS PROJECT/
├── README.md                    # Root workspace documentation
└── bioair/
    ├── assets/
    │   ├── sidebar_moss.jpg         # Botanical moss macro texture
    │   └── vertical_biofilter.jpg   # Roadside vertical biofilter installation
    ├── index.html                   # Core SPA markup across all screens
    ├── styles.css                   # Glassmorphic dark styling & responsive grid
    ├── app.js                       # SPA navigation, live sensor loops, Chart.js configs
    └── README.md                    # Subdirectory documentation
```

---

## 🔬 Hardware Architecture (Target IoT Integration)

```
[ Ambient Urban Air ]
         │
         ▼
 ┌───────────────┐
 │   MQ-135      │ ──► Ambient AQI, CO₂, NOx, Benzene
 │   DHT11       │ ──► Temperature & Relative Humidity
 └───────┬───────┘
         │
         ▼
 ┌───────────────┐
 │  ESP32 / MCU  │ ──► WiFi / LoRaWAN Data Stream
 └───────┬───────┘
         │
         ▼
 ┌───────────────┐
 │ BIOAIR Cloud  │ ──► Real-Time Analytics & Automation Trigger (Misting / Fans)
 └───────────────┘
```

---

## 🌿 BIOAIR Mission
*"Biological filters for a healthier planet."*
Transforming urban concrete corridors into self-sustaining, air-cleaning living ecosystems through intelligent telemetry.
