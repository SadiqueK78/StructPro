# StructPro \| Structured Product Configurator

StructPro is an institutional-grade financial technology platform
designed for wealth managers, family offices, and investment bankers
operating in the Indian capital markets. It provides a powerful
interface for structuring, simulating, and generating complex structured
financial products with a focus on Indian blue-chip equities and
benchmark indices.

------------------------------------------------------------------------

## 📌 Table of Contents

-   [Introduction](#introduction)
-   [Core Features](#-core-features)
-   [Architecture Overview](#-architecture-overview)
-   [Installation](#-installation)
-   [Usage](#-usage)
-   [Configuration](#-configuration)
-   [Project Structure](#-project-structure)
-   [Dependencies](#-dependencies)
-   [Examples](#-examples)
-   [Documentation](#-documentation)
-   [Troubleshooting](#-troubleshooting)
-   [Disclaimer](#-disclaimer)

------------------------------------------------------------------------

## Introduction

StructPro enables financial professionals to design and evaluate
structured investment products through an intuitive, simulation-driven
interface. It combines configurable product logic, interactive payoff
visualization, and automated document generation into a unified platform
tailored to Indian regulatory and market standards.

The platform supports structured instruments such as Autocallables,
Accumulators, and Fixed Coupon Notes (FCNs), providing instant scenario
modeling and draft documentation output.

------------------------------------------------------------------------

## 🚀 Core Features

### Product Configurator

-   Configure complex payoff structures\
-   Define underlying assets, barriers, coupons, tenors, and protection
    levels\
-   Real-time recalculation of payoffs

### Indian Market Localization

-   Support for Indian blue-chip equities and indices\
-   Indian numbering system (Lakhs/Crores)\
-   Regulatory-aligned terminology and risk classification

### Interactive Payoff Diagrams

-   Dynamic scenario modeling\
-   High-fidelity charts with multi-scenario comparison\
-   Instant recalculation on parameter changes

### Key Fact Sheet (KFS) Generator

-   Automated draft generation\
-   Structured payoff explanation\
-   Risk categorization framework\
-   Compliance-ready formatting

### UCP Builder (Unified Component Product Builder)

-   Low-code orchestration interface\
-   Drag-and-assemble product logic blocks\
-   Combine bonds, derivatives, and barriers visually

### Persistent Configuration History

-   Save and revisit modeled structures\
-   Quick iteration and duplication\
-   Efficient client workflow support

------------------------------------------------------------------------

## 🏗 Architecture Overview

StructPro follows a modular front-end architecture with component-based
rendering and simulation logic abstraction.

Core Principles: - Type-safe modeling engine\
- Declarative UI components\
- Separation of payoff logic from visualization\
- Reusable configuration primitives\
- Stateless simulation engine

------------------------------------------------------------------------

## 🛠 Installation

### Prerequisites

-   Node.js (v18+ recommended)\
-   npm or yarn package manager

### Clone Repository

``` bash
git clone <repository-url>
cd structpro
```

### Install Dependencies

``` bash
npm install
```

### Run Development Server

``` bash
npm run dev
```

Open: http://localhost:9002

------------------------------------------------------------------------

## ▶ Usage

1.  Navigate to the Product Configurator.\
2.  Select product type (Autocallable / Accumulator / FCN).\
3.  Configure underlying asset, barrier levels, coupon rate, tenor, and
    protection structure.\
4.  Review dynamically generated payoff diagram.\
5.  Generate Key Fact Sheet (KFS).\
6.  Save configuration for future use.

------------------------------------------------------------------------

## ⚙ Configuration

Environment configuration can be managed using a standard `.env` file:

NEXT_PUBLIC_APP_NAME=StructPro\
NEXT_PUBLIC_ENVIRONMENT=development

Ensure environment variables are configured prior to deployment.

------------------------------------------------------------------------

## 📁 Project Structure

src/\
├── app/\
├── components/\
│ ├── configurator/\
│ ├── ucp/\
│ └── ui/\
├── lib/\
└── styles/

------------------------------------------------------------------------

## 📦 Dependencies

-   Next.js 15 (App Router)\
-   TypeScript\
-   Tailwind CSS\
-   ShadCN UI (Radix Primitives)\
-   Recharts\
-   Lucide React\
-   Framer Motion

------------------------------------------------------------------------

## 🧪 Examples

Autocallable Note: - Quarterly observation\
- 100% capital protection\
- 8% annualized coupon\
- Knock-in barrier at 70%

Fixed Coupon Note (FCN): - Monthly coupon payout\
- Conditional protection\
- Worst-of underlying structure

Accumulator: - Daily strike observation\
- Leveraged accumulation post-barrier breach

------------------------------------------------------------------------

## 📚 Documentation

Internal documentation should cover payoff modeling logic, barrier event
mechanics, coupon accrual methodology, risk categorization framework,
and compliance alignment process.

------------------------------------------------------------------------

## 🛠 Troubleshooting

Port Already in Use: lsof -i :9002\
kill -9 `<PID>`{=html}

Dependency Conflicts: rm -rf node_modules package-lock.json\
npm install

Build Issues: npm run build

Ensure Node.js version compatibility.

------------------------------------------------------------------------

## ⚖ Disclaimer

This application is a financial simulation tool.

The generated payoff diagrams and Key Fact Sheets are for informational
purposes only and do not constitute financial advice, an offer, or a
solicitation to invest.

Structured products involve significant risk, including the potential
loss of principal capital. Users must conduct independent due diligence
and consult licensed financial professionals before making investment
decisions.
