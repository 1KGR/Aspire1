# Aspire1 — Developer Guide & Setup

Welcome to the **Aspire1** codebase. This guide details everything a new engineer needs to clone, configure, run, test, and contribute to Aspire1 cleanly and securely.

---

## 1. Prerequisites

- **Node.js**: `v20.x` or `v22.x` (LTS recommended)
- **Package Manager**: `npm` (`v10+`)
- **Git**: `2.30+`
- **Google Gemini API Key**: Optional for offline development (fallbacks provided), required for live AI responses.

---

## 2. Quickstart (New Machine Setup)

Follow these exact steps to get running in under 2 minutes:

```bash
# 1. Clone the canonical repository
git clone https://github.com/1KGR/Aspire1.git
cd Aspire1

# 2. Install dependencies
npm install

# 3. Create your local environment file from the template
cp .env.example .env

# 4. Configure your Gemini API key in .env (DO NOT commit this file!)
# Edit .env:
# GEMINI_API_KEY=your_gemini_api_key_here

# 5. Start the local development server
npm run dev

# 6. Run the complete automated test suite (98 tests)
npm test
```

The application will be available at:
👉 **http://localhost:5173**

---

## 3. Environment Variables

Aspire1 uses strict server-side environment variable handling. The browser client **never** receives secrets or API keys.

| Variable | Description | Required? | Default |
| :--- | :--- | :--- | :--- |
| `PORT` | Local API server / Vite dev port | No | `5173` (dev) / `3001` (prod) |
| `NODE_ENV` | Environment mode (`development` or `production`) | No | `development` |
| `GEMINI_API_KEY` | Google Gemini API secret key (server-side only) | Optional | `""` (uses high-fidelity pedagogical fallbacks) |
| `GEMINI_MODEL` | Primary model identifier | No | `gemini-3.6-flash` |
| `JWT_SECRET` | Secret key for signing production JWTs | Production | Configured via cloud KMS |
| `STORAGE_PROVIDER`| Document storage provider (`local` / `s3` / `gcs`) | No | `local` |

> ⚠️ **CRITICAL RULE**: Never prefix secrets with `VITE_`. Any variable starting with `VITE_` is automatically inlined into the client-side JavaScript bundle.

---

## 4. Architecture Overview

Aspire1 follows a hardened client-server separation:

```
[ Browser / Mobile Client ]
         │
         │ Authenticated HTTPS + Cryptographic Bearer Token
         ▼
[ Aspire1 Server Boundary (/api/*) ]
   ├── Server-Derived Identity Validation (auth.userId)
   ├── Rate Limiting & Anti-Tampering
   ├── Multi-Step Idempotent Account Deletion Engine
   ├── Private Academy Document Storage
   └── Server-Side Gemini Client (@google/genai)
         │
         │ Encrypted Server-to-Server
         ▼
[ Google Gemini API ]
```

### Key Architectural Pillars:
1. **Server-Derived Identity**: The client's identity is derived strictly from the validated Bearer token. Client-supplied `userId`, `tenantId`, or `profileId` fields are treated as untrusted input.
2. **Dev OTP Restriction**: In development, verification OTP `123456` is enabled for ease of testing. In production (`NODE_ENV=production`), `123456` is strictly rejected and real SMS/Email OTP generation is enforced.
3. **Idempotent Account Deletion**: Deletions follow an audited 6-step workflow:
   $\text{Job Creation} \rightarrow \text{Database Purge} \rightarrow \text{Storage Purge} \rightarrow \text{Auth Revocation} \rightarrow \text{Verification (0 Residuals)} \rightarrow \text{Complete}$.

---

## 5. Automated Testing

Aspire1 includes 98 automated tests across 6 dedicated test suites:

```bash
# Run all test suites
npm test

# Or run individual test suites:
node scripts/test_rc2_production_backend.cjs   # 31 production backend & security tests
node scripts/test_e2e_journey.cjs              # 27 end-to-end user journey tests
node scripts/test_knowledge_graph.cjs          # 11 canonical syllabus tests
node scripts/test_phase11_exam_watch.cjs       # 12 official gazette & notification tests
node scripts/test_phase12_closed_beta.cjs      # 10 closed beta funnel & telemetry tests
node scripts/test_phase13_beta.cjs             # 7 telemetry isolation & reset tests
```

---

## 6. Git & Contribution Workflow

```
main (Protected)
  ▲
  └── feature/your-feature-name
        ├── Develop
        ├── npm run build
        ├── npm test
        └── Commit & Pull Request
```

### Git Commit Guidelines:
- `feat: add production auth boundary`
- `fix: prevent cross-user document access`
- `test: add tenant isolation test cases`
- `docs: update deployment architecture`

Avoid vague commit messages such as "fixes" or "updates".
