# MineImpact - Mining Life Cycle Assessment (LCA) Platform

MineImpact is a web-based Life Cycle Assessment (LCA) and sustainability analytics platform designed to model, quantify, and mitigate the environmental impacts of mining operations.

---

## 🚀 Features

- **Mining LCA Engine**: Compute environmental impacts across GWP (Global Warming Potential), acidification, water consumption, eutrophication, and land transformation.
- **Interactive Assessment Wizard**: Multi-stage input wizard tailored to extraction, processing, smelting, and transport.
- **Dynamic Dashboards**: Real-time analytics, emission KPI cards, and comparative visual graphs.
- **Automated Reporting**: Export comprehensive executive sustainability reports in PDF format.
- **Scenario Comparison**: Side-by-side comparative analysis of traditional vs. green mining scenarios.
- **Authentication & Security**: Secure JWT authentication and MongoDB user assessment persistence.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 (Vite)
- **Styling**: Vanilla CSS (Custom Design System, Glassmorphism, Theme Variables)
- **Icons & Charts**: Chart.js / Lucide-React / SVG Assets
- **PDF Generation**: jsPDF & html2canvas

### Backend
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT & bcryptjs
- **Architecture**: Modular Service-Oriented (LCA Engine, LCIDatabaseProvider, DemoProvider)

---

## 📂 Project Structure

```
MINEIMPACT/
├── backend/                # Express REST API & LCA Engine
│   ├── src/
│   │   ├── config/         # Database connection
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Auth verification
│   │   ├── models/         # MongoDB Mongoose schemas
│   │   ├── routes/         # Express API routes
│   │   ├── services/lca/   # LCA calculation engine & providers
│   │   └── server.js       # Entry point
│   └── package.json
├── frontend/               # React + Vite UI
│   ├── src/
│   │   ├── assets/         # Images & static assets
│   │   ├── components/     # UI components (Home, About, Dashboard, Wizard, Auth)
│   │   ├── utils/          # Calculations & PDF generator
│   │   ├── App.jsx         # App routing and state
│   │   └── main.jsx        # Frontend entry point
│   └── package.json
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (local daemon or MongoDB Atlas URI)
- [Git](https://git-scm.com/)

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder (or copy from `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mineimpact
JWT_SECRET=your_jwt_secret_key_here
```

Start the backend server:
```bash
npm start
# or for development with nodemon:
npm run dev
```

The backend will start at `http://localhost:5000`.

---

### 2. Frontend Setup

In a new terminal:
```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`.

---

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
