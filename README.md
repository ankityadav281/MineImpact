# MineImpact — Mining Life Cycle Assessment (LCA) & Sustainability Platform

**MineImpact** is a comprehensive, full-stack Life Cycle Assessment (LCA) and environmental sustainability intelligence platform engineered specifically for the mining and mineral extraction industries. It models, quantifies, benchmarks, and provides actionable pathways to mitigate environmental impacts across all stages of mining operations.

---

## 🌟 Key Features

- **Mining LCA Calculation Engine**:
  - Quantifies Global Warming Potential (GWP / Carbon Footprint in $\text{kg CO}_2\text{e}$), Acidification Potential ($\text{kg SO}_2\text{e}$), Eutrophication Potential ($\text{kg PO}_4^{3-}\text{e}$), Water Depletion ($\text{m}^3$), and Land Transformation ($\text{m}^2$).
  - Full life-cycle boundary support: Extraction, Processing & Beneficiation, Smelting & Refining, and Product Logistics/Transport.
- **Interactive Assessment Wizard**:
  - Multi-step, intuitive parameter configuration with presets for common minerals (e.g., Copper, Iron Ore, Gold, Lithium, Bauxite).
  - Configurable ore grades, fuel choices, clean energy shares, transport modes, and water recycling ratios.
- **Analytics & Executive Dashboard**:
  - Real-time environmental KPI cards, breakdown charts by process stage and impact category.
  - Baseline vs. Green Scenario comparative modeling with projected footprint savings.
  - Interactive assessment history with granular inspection and deletion capabilities.
- **Automated PDF Sustainability Reports**:
  - Export executive-ready, high-resolution PDF compliance and sustainability reports with embedded data tables and charts using `jsPDF` & `html2canvas`.
- **Secure Authentication & Data Persistence**:
  - Complete user authentication lifecycle (Sign Up, Log In, Token Verification, Password Reset).
  - Secure JWT session handling with encrypted passwords and MongoDB persistence.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: [React 18](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (Design token architecture, Glassmorphism, Responsive Grid System)
- **Visuals & Icons**: [Lucide React](https://lucide.dev/)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF) & [html2canvas](https://html2canvas.hertzen.com/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose ODM](https://mongoosejs.com/)
- **Authentication**: JSON Web Tokens (`jsonwebtoken`) & `bcryptjs`
- **Architecture**: Modular service-oriented pattern (LCA Engine, LCI Database Providers, Unit Converters)

---

## 📂 Repository Structure

```
MINEIMPACT/
├── backend/
│   ├── src/
│   │   ├── config/              # MongoDB connection configuration
│   │   ├── controllers/         # Authentication & Assessment controller logic
│   │   ├── middleware/          # JWT protect middleware
│   │   ├── models/              # Mongoose data models (User, Assessment)
│   │   ├── routes/              # Express REST endpoints
│   │   ├── services/lca/        # LCA Calculation Engine & LCI Providers
│   │   └── server.js            # Express server entry point
│   ├── .env.example             # Backend environment template
│   └── package.json
│
├── frontend/
│   ├── public/                  # Static assets & SVG icons
│   ├── src/
│   │   ├── assets/              # UI images and vector art
│   │   ├── components/
│   │   │   ├── About/           # About page & methodology overview
│   │   │   ├── Auth/            # Login, Signup, Forgot Password views
│   │   │   ├── Dashboard/       # Main analytics dashboard & metrics
│   │   │   ├── Home/            # Landing page sections & features
│   │   │   └── Legal/           # Terms & Privacy policies
│   │   ├── config/              # Client configuration & API URL
│   │   ├── utils/               # PDF generation & sustainability calculators
│   │   ├── App.jsx              # Main React router & global state
│   │   ├── index.css            # Design tokens, variables & base styles
│   │   └── main.jsx             # React DOM entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started (Local Development)

### Prerequisites

Ensure you have the following installed on your system:
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **MongoDB** (Local MongoDB Community Server running on port `27017` or a MongoDB Atlas URI)

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/ankityadav281/MineImpact.git
cd MineImpact
```

---

### Step 2: Configure & Start the Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your `.env` configuration file:
   ```bash
   cp .env.example .env
   ```
   *Verify your `.env` settings:*
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/mineimpact
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   ```
4. Start the backend API server:
   ```bash
   # Development mode with hot-reloading (nodemon)
   npm run dev

   # Or standard production mode
   npm start
   ```
   *The backend will start listening at:* `http://localhost:5000`

---

### Step 3: Configure & Start the Frontend

1. In a separate terminal window, navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to: `http://localhost:5173`

---

## 📡 REST API Reference

### Authentication Endpoints (`/api/auth`)

| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/signup` | Register a new user account | No |
| `POST` | `/api/auth/login` | Authenticate user & receive JWT token | No |
| `GET` | `/api/auth/me` | Retrieve authenticated user profile | Yes (Bearer Token) |
| `POST` | `/api/auth/forgot-password` | Request password reset instructions | No |

### Assessment Endpoints (`/api/assessments`)

| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/assessments` | Fetch all assessments for authenticated user | Yes (Bearer Token) |
| `POST` | `/api/assessments` | Create and compute a new LCA assessment | Yes (Bearer Token) |
| `DELETE` | `/api/assessments/:id` | Delete an existing assessment by ID | Yes (Bearer Token) |

---

## 📊 LCA Impact Categories & Scope

| Impact Category | Metric Unit | Description |
| :--- | :--- | :--- |
| **Global Warming Potential (GWP)** | $\text{kg CO}_2\text{e}$ | Greenhouse gas emissions from fossil fuel, electricity, and smelting |
| **Acidification Potential (AP)** | $\text{kg SO}_2\text{e}$ | Sulfur and nitrogen emissions causing acid precipitation |
| **Eutrophication Potential (EP)** | $\text{kg PO}_4^{3-}\text{e}$ | Nutrient runoff impact on freshwater and marine ecosystems |
| **Water Consumption** | $\text{m}^3$ | Net water consumed across processing, tailings, and dust suppression |
| **Land Transformation** | $\text{m}^2$ | Direct surface area altered by pit excavation, waste rock, and facilities |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
