# 🐇 RabbitLab — Interactive RabbitMQ Architecture Simulator

> A real-time, visual simulation tool for learning and exploring RabbitMQ message queue architecture — right in your browser.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=flat-square&logo=tailwindcss)
![Zustand](https://img.shields.io/badge/Zustand-5-orange?style=flat-square)

---

## ✨ Overview

**RabbitLab** is an interactive, browser-based simulator that lets you visually explore how messages flow through a RabbitMQ system — from a **Publisher**, through an **Exchange**, into **Queues**, and finally consumed by **Consumers** — all in real time.

Whether you're a developer learning distributed systems or an architect designing event-driven pipelines, RabbitLab gives you a hands-on, visual playground without needing a live RabbitMQ broker.

---

## 🎯 Features

### 🔀 Full Exchange Type Support
| Exchange Type | Description |
|---|---|
| **Direct** | Routes messages to queues whose binding key exactly matches the routing key |
| **Fanout** | Broadcasts messages to all bound queues, ignoring routing keys |
| **Topic** | Routes via wildcard patterns (`*` matches one word, `#` matches zero or more) |
| **Headers** | Routes based on message headers (`x-match: all` or `x-match: any`) |

### ⚙️ Advanced Queue & Consumer Configuration
- **Message TTL (Time-To-Live)**: Watch messages expire in real time
- **Dead Letter Exchange (DLX)**: Simulate rejected or expired messages being re-routed
- **Max Queue Length**: Trigger overflow behaviors (`drop-head` or `reject-publish`)
- **Prefetch Count**: Control consumer backpressure
- **Auto / Manual ACK**: Toggle automatic vs. manual message acknowledgment
- **NACK + Requeue**: Simulate message retry or dead-lettering on failure
- **Consumer Failure Rate**: Inject random consumer failures to test your DLQ setup

### 📚 Learning & Exploration Tools
- **Tutorial Mode**: 5 guided step-by-step lessons covering:
  1. Direct Routing
  2. Topic Wildcard Matching
  3. Competing Consumers (Work Queue)
  4. ACK / NACK Handling
  5. Dead Letter Queue
- **Preset Topologies**: Load full, ready-made architectures instantly:
  - *E-Commerce Orders (Topic + DLQ)*
  - *Competing Consumers (Work Queue)*
  - *Publish / Subscribe (Fanout Exchange)*
- **NET DOWN Simulation**: Cut simulated network connectivity to see message backpressure and queue buildup in action
- **Speed Control**: Slow down or speed up the simulation (0.5x — 4x) for easier observation

### 📊 Real-Time Metrics & Inspector
- Live **Event Log** panel showing every PUBLISH / ROUTE / ACK / NACK / DLQ event
- **Node Inspector**: Click any node to view and edit its properties (routing key, TTL, prefetch count, etc.)
- **System Metrics Panel**: Publish rate, consume rate, queue depth, throughput, and more
- **Message Particles Overlay**: Animated "message dots" flying across the canvas in real time

---

## 🏗️ Architecture

RabbitLab uses a **tick-based simulation engine** running inside React at ~20 ticks per second, similar to a game loop.

```
App.tsx
 └── setInterval (50ms tick) → useRabbitStore.tickSimulation()
      ├── Process auto-publish rates
      ├── Route messages through exchanges (direct/fanout/topic/headers logic)
      ├── Apply TTL expiration & DLX re-routing
      ├── Dispatch messages to consumer workers
      ├── Handle ACK / NACK / Requeue
      └── Update animation paths (MessageParticlesOverlay)
```

### Key Layers

| Layer | Technology | Responsibility |
|---|---|---|
| UI Components | React 19 + TSX | Rendering nodes, panels, modals |
| Simulation State | Zustand | Centralized simulation engine & state |
| Node Graph | @xyflow/react | Drag-and-drop node canvas & edge drawing |
| Animations | Framer Motion (`motion`) | UI transitions and micro-animations |
| Styling | Tailwind CSS v4 | Utility-first dark theme styling |

---

## 📁 Project Structure

```
rabbitmq-lab/
├── src/
│   ├── App.tsx                    # Entry point + simulation game loop
│   ├── main.tsx                   # React app bootstrap
│   ├── index.css                  # Global Tailwind styles
│   ├── components/
│   │   ├── Canvas/
│   │   │   ├── RabbitCanvas.tsx          # Main @xyflow/react canvas
│   │   │   ├── PublisherNode.tsx         # Publisher custom node
│   │   │   ├── ExchangeNode.tsx          # Exchange custom node
│   │   │   ├── QueueNode.tsx             # Queue custom node
│   │   │   ├── ConsumerNode.tsx          # Consumer custom node
│   │   │   └── MessageParticlesOverlay.tsx # Animated message dots
│   │   ├── Inspector/
│   │   │   ├── NodeInspector.tsx         # Right panel: node config editor
│   │   │   └── EventLogPanel.tsx         # Right panel: event stream log
│   │   ├── BottomPanel/
│   │   │   └── BottomDrawer.tsx          # Bottom: metrics & message stream
│   │   ├── Header.tsx                    # Top toolbar (presets, controls)
│   │   ├── SidebarNodeLibrary.tsx        # Left panel: drag-and-drop library
│   │   ├── TutorialModal.tsx             # Tutorial lesson overlay
│   │   └── GuideModal.tsx               # Reference guide modal
│   ├── store/
│   │   └── useRabbitStore.ts            # Zustand store: core simulation engine
│   ├── types/
│   │   └── rabbitmq.ts                  # All TypeScript interfaces & types
│   └── utils/                           # Utility functions & helpers
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd rabbitmq-lab

# Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

Then open your browser and navigate to:
```
http://localhost:3000
```

### Other Commands

```bash
npm run build     # Build for production
npm run preview   # Preview the production build
npm run lint      # TypeScript type-check (tsc --noEmit)
```

---

## 🧪 Quick Start Guide

1. **Load a Preset**: Select *"E-Commerce Orders (Topic + DLQ)"* from the Header dropdown.
2. **Publish a Message**: Click the **Publish Message** button on the `OrderService` Publisher node.
3. **Watch the Flow**: A glowing message dot will travel: `Publisher → Exchange → Queue → Consumer`.
4. **Experiment**: Change the routing key to `order.cancel` and re-publish — observe how the Topic Exchange distributes the message differently!
5. **Simulate Failure**: Enable NET DOWN to block consumers and watch messages pile up in queues.

---

## 📄 License

This project is intended for educational and demonstration purposes.

---

> *Built to make distributed systems concepts tangible and fun to explore.*
