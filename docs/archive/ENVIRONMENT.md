# Aspire1 Environment Configuration & Deployment Matrix

This document outlines environment variable schemas, validation behavior, and service configuration across Development, Staging, and Production tiers.

---

## 1. Environment Variable Matrix

| Variable Name | Tier | Purpose | Format / Example | Default / Fallback |
| :--- | :--- | :--- | :--- | :--- |
| `NODE_ENV` | All | Application runtime environment | `development` \| `production` | `development` |
| `PORT` | All | HTTP server listener port | `5173` \| `3001` | `5173` |
| `GEMINI_API_KEY` | Server | Google Gemini API secret key | `AIza...` or `AQ....` | `""` (Pedagogical fallbacks) |
| `GEMINI_MODEL` | Server | Primary Gemini model identifier | `gemini-3.6-flash` | `gemini-3.6-flash` |
| `JWT_SECRET` | Server | Cryptographic JWT signing secret | 256-bit random hex string | Dev token fallback |
| `OTP_EXPIRY_SECONDS`| Server | Validity duration for verification OTPs | Integer (e.g. `300`) | `300` (5 minutes) |
| `DATABASE_URL` | Server | Production relational/NoSQL DB URI | `postgres://...` | Local `cloud_db.json` |
| `STORAGE_PROVIDER` | Server | Object storage engine | `local` \| `s3` \| `gcs` | `local` |
| `STORAGE_BUCKET` | Server | Cloud object storage bucket name | String (e.g. `aspire1-docs`) | Local directory |
| `SMS_PROVIDER` | Server | SMS verification gateway | `mock` \| `twilio` \| `sns` | `mock` |

---

## 2. Tier Configurations

### A. Local Development (`NODE_ENV=development`)
- **Port**: `5173` (Vite dev server with built-in API middleware).
- **OTP Mode**: `123456` accepted alongside dynamically generated production OTPs.
- **AI Mode**:
  - If `GEMINI_API_KEY` is present in `.env`: live Gemini queries via `@google/genai` (with fallback to `gemini-flash-latest`).
  - If `GEMINI_API_KEY` is absent: seamless fallback to verified pedagogical curriculum lessons.
- **Data Store**: Local disk persistence via `server/data/cloud_db.json`.

### B. Staging Environment (`NODE_ENV=production`)
- **Port**: `3001` (Node.js standalone service behind reverse proxy).
- **OTP Mode**: `123456` strictly prohibited; real OTP generation active.
- **AI Mode**: Live Google Gemini integration with automated circuit breaking and timeout handling.
- **Storage**: Encrypted cloud object storage bucket.

### C. Production Environment (`NODE_ENV=production`)
- **Authentication**: Strict cryptographic JWT tokens, short-lived with refresh tokens.
- **Network**: HTTPS only, HSTS headers enabled, CORS restricted to verified domain.
- **Data Protection**: Encrypted at rest (AES-256), encrypted in transit (TLS 1.3).
- **Account Deletion**: 6-stage audited asynchronous workflow with verifiable residual checks.

---

## 3. Secret Management Best Practices

1. **Never commit `.env` or credential files to Git**. Verified by `.gitignore`.
2. **Never expose keys to the client**. Only variables starting with `VITE_` are accessible in the browser; `GEMINI_API_KEY` is strictly server-side.
3. **Automated Auditing**: Run `node scripts/test_rc2_production_backend.cjs` before every release to verify that build assets contain zero credentials.
