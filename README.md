# NSR DAIRY — Sambasiva Dairy Spatial Platform

A spatial 3D dairy storefront, customer & admin attendance ledger (`#portal`), and complete **Milk Attendance & Collection Management System** (`#milk-attendance`).

## Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS v4, Framer Motion, Three.js, Lucide Icons, jsPDF
- **Backend API:** Node.js HTTP REST API (`server/milkAttendanceApi.mjs`) with AES-256-GCM PII encryption, salted `scrypt` authentication, HMAC bearer sessions, rate limiting, and strict CORS/CSP security headers

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and populate strong secrets and bootstrap credentials:
   ```bash
   cp .env.example .env
   ```

3. **Run Backend API & Frontend:**
   ```bash
   # Terminal 1
   npm run dev:api

   # Terminal 2
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```
