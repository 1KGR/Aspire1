# ASPIRE1 — RC-3 PRODUCTION DEPLOYMENT GUIDE

**Target Platform**: Aspire1 Production Services  
**Release**: RC-3  
**Compatibility**: Node.js v20+, Supabase PostgreSQL, Firebase Auth, Google Cloud Storage (GCS), Gemini 2.5 Flash

---

## 1. Overview & Architecture Prerequisites

Aspire1 is architected to operate identically across local development, staging, and production environments through unified adapter layers (`PrismaAdapter`, `FirebaseAdmin`, `GcsAdapter`).

### Minimum System Requirements
- **Node.js**: v20.x or v22.x LTS
- **Package Manager**: `npm` v10+
- **Database**: PostgreSQL 15+ (Supabase free tier or self-hosted)
- **Object Storage**: Google Cloud Storage bucket (or local filesystem for dev/staging)
- **Memory**: Minimum 512 MB RAM (1 GB recommended for production container)

---

## 2. Environment Configuration

Aspire1 reads configuration from OS environment variables or a local `.env` file during startup. Template configurations are provided:
- `.env.example` — Complete template with inline documentation.
- `.env.staging.example` — Recommended settings for staging / QA.
- `.env.production.example` — Hardened configuration for live production.

### Core Production Environment Variables

```bash
# Server Runtime
NODE_ENV=production
PORT=3001
CORS_ORIGIN=https://aspire1.app

# Security & Sessions
JWT_SECRET=use_a_strong_64_character_random_hex_string_here

# Database (Supabase PostgreSQL)
DATABASE_URL="postgres://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgres://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

# Google Gemini API
GEMINI_API_KEY=AIzaSyYourProductionGeminiApiKeyHere
GEMINI_TIER=paid
AI_RPM_POLICY=paid

# Firebase Authentication (Admin SDK)
FIREBASE_PROJECT_ID=aspire1-prod
FIREBASE_SERVICE_ACCOUNT_JSON='{"type":"service_account","project_id":"aspire1-prod",...}'
SMS_PROVIDER=firebase

# Google Cloud Storage
STORAGE_PROVIDER=gcs
GCP_PROJECT_ID=aspire1-prod
GCS_BUCKET=aspire1-production-vault
GOOGLE_APPLICATION_CREDENTIALS=/etc/secrets/gcs-service-account.json
```

---

## 3. Cloud Services Setup & Activation Steps

### Step 3.1: Supabase PostgreSQL Setup
1. Log in to [Supabase](https://supabase.com) and create a new project named `aspire1-prod` in region `ap-south-1` (Mumbai).
2. Go to **Project Settings** > **Database** > **Connection Pooling**.
3. Copy the **Transaction** connection string for `DATABASE_URL` (Port 6543 with PgBouncer enabled).
4. Copy the **Session** connection string for `DIRECT_URL` (Port 5432 for running migrations).
5. From the root directory, push the Prisma schema to create all 20 tables:
   ```bash
   npx prisma db push
   ```
6. Alternatively, generate and execute Prisma client migrations:
   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

### Step 3.2: Firebase Authentication Setup
1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a project (`aspire1-prod`).
2. Navigate to **Build** > **Authentication** > **Sign-in method**.
3. Enable **Google**:
   - Add your support email and authorized domain (`aspire1.app`).
4. Enable **Phone**:
   - Turn on Phone Authentication.
   - For India (+91), ensure SMS quota is configured.
5. Generate Admin SDK Service Account credentials:
   - Go to **Project Settings** > **Service accounts**.
   - Click **Generate new private key**.
   - Store the JSON content securely and set it as `FIREBASE_SERVICE_ACCOUNT_JSON` or point `GOOGLE_APPLICATION_CREDENTIALS` to its path.

### Step 3.3: Google Cloud Storage (GCS) Setup
1. Open the [Google Cloud Console](https://console.cloud.google.com) and navigate to **Cloud Storage** > **Buckets**.
2. Create a bucket named `aspire1-production-vault`:
   - Location type: **Region** (`asia-south1` - Mumbai).
   - Storage class: **Standard**.
   - Access control: **Uniform** (enforce public access prevention).
3. Create a Service Account with the role **Storage Object Admin**:
   - Download the JSON key file.
   - Mount this key file into your production container (e.g., at `/etc/secrets/gcs-service-account.json`).
4. Configure bucket CORS policy for client uploads (if direct uploads are used):
   ```json
   [
     {
       "origin": ["https://aspire1.app"],
       "method": ["GET", "PUT", "POST", "HEAD"],
       "responseHeader": ["Content-Type", "Authorization"],
       "maxAgeSeconds": 3600
     }
   ]
   ```

### Step 3.4: Google Gemini AI API Configuration
1. Obtain an API key from [Google AI Studio](https://aistudio.google.com/).
2. For production workloads with thousands of users, link a Google Cloud Billing account to enable **Pay-as-you-go** pricing (eliminates the 15 RPM free-tier limit).
3. Set `GEMINI_API_KEY` and specify `GEMINI_TIER=paid` in your environment.

---

## 4. Container & Platform Deployment

### Deploying via Docker

Create a `Dockerfile` for containerized hosting (Render, Cloud Run, Railway, or AWS ECS):

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/dist-server ./dist-server
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/server ./server
EXPOSE 3001
CMD ["npm", "run", "server:start"]
```

### Deploying to Render / Railway
1. Connect your GitHub repository (`main` branch).
2. Set Environment to **Node**.
3. **Build Command**: `npm ci && npx prisma generate && npm run build`
4. **Start Command**: `npm run server:start`
5. Under **Environment Variables**, paste all production secrets defined in Section 2.
6. Under **Health Check Path**, enter `/healthz`.

---

## 5. Post-Deployment Verification & Smoke Tests

After deployment, execute the following smoke tests against your live domain:

### Test 1: Liveness Check
```bash
curl -i -X GET https://api.aspire1.app/healthz
```
*Expected Response*: `200 OK`, `{"status":"alive","uptime":...,"timestamp":...}`

### Test 2: Readiness & Dependency Diagnostics
```bash
curl -i -X GET https://api.aspire1.app/readyz
```
*Expected Response*: `200 OK`, `{"ready":true,"checks":{"db":"ok","auth":"ok","storage":"ok","ai":"ok"}}`

### Test 3: Unauthenticated Security Boundary
```bash
curl -i -X GET https://api.aspire1.app/api/user/me
```
*Expected Response*: `401 Unauthorized`, `{"error":"Unauthorized: Missing or invalid token"}`

### Test 4: Rate Limiter Verification
Issue 6 rapid POST requests to `/api/auth/phone/send-otp`:
*Expected Result*: The 6th request returns `429 Too Many Requests` with a `Retry-After` header.

### Test 5: Full Automated Suite Execution
Run the automated test suite in staging environment:
```bash
npm run test:all
```
All 201 automated tests must report passing before routing live student traffic.
