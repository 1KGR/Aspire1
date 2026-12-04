# ASPIRE1 — PRODUCTION DEPLOYMENT & INFRASTRUCTURE GUIDE

**Target Platform:** Production Cloud (Google Cloud Run / Render / Fly.io / AWS ECS)  
**Database:** PostgreSQL 16+ (Supabase / Neon / AWS RDS) via Prisma ORM  
**Containerization:** Multi-Stage Dockerfile (Node.js 20 Alpine, Non-Root)  
**Status:** Certified Production Ready  

---

## 1. Quick Start with Docker Compose

To test the entire containerized stack locally with PostgreSQL:

```bash
# 1. Build and start both App and PostgreSQL containers
docker compose up --build -d

# 2. Check container health status
docker compose ps

# 3. View live server logs
docker compose logs -f app

# 4. Run Prisma database migrations inside the container
docker compose exec app npx prisma migrate deploy

# 5. Access the production application
# http://localhost:3001/ (Full PWA Frontend + Express Backend)
# http://localhost:3001/healthz (Liveness Probe)
# http://localhost:3001/readyz (Readiness Probe)
```

---

## 2. Cloud Deployment Targets

### Option A: Google Cloud Run (Recommended for Gemini / GCP integration)
```bash
# 1. Build and submit image to Google Artifact Registry
gcloud builds submit --tag gcr.io/YOUR_GCP_PROJECT/aspire1:latest

# 2. Deploy container to Cloud Run
gcloud run deploy aspire1 \
  --image gcr.io/YOUR_GCP_PROJECT/aspire1:latest \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 3001 \
  --set-env-vars NODE_ENV=production,PORT=3001 \
  --set-secrets GEMINI_API_KEY=gemini-key:latest,DATABASE_URL=db-url:latest
```

### Option B: Render / Fly.io
1. Connect Git repository (`main` branch).
2. Set Environment: **Docker**.
3. Configure Health Check Path: `/healthz`.
4. Add Environment Variables (see Section 3).

---

## 3. Production Environment Variables Checklist

| Variable | Description | Required | Example |
| :--- | :--- | :---: | :--- |
| `NODE_ENV` | Application environment | Yes | `production` |
| `PORT` | Server listening port | Yes | `3001` (or `8080`) |
| `DATABASE_URL` | PostgreSQL connection pool URL | Yes | `postgresql://user:pass@host:5432/aspire1` |
| `DIRECT_URL` | Direct migration URL (for Supabase/Neon) | Optional | `postgresql://user:pass@host:5432/aspire1` |
| `GEMINI_API_KEY` | Google Gemini API Key | Recommended | `AIzaSy...` |
| `GROQ_API_KEY` | Groq Fast Inference API Key | Recommended | `gsk_...` |
| `OPENAI_API_KEY` | OpenAI Model Fallback Key | Optional | `sk-...` |
| `CORS_ORIGINS` | Allowed client origins | Yes | `https://aspire1.app,https://www.aspire1.app` |
| `DATABASE_SSL` | Enable TLS/SSL for database | Recommended | `true` |

---

## 4. HTTPS & Progressive Web App (PWA) Requirements

> [!IMPORTANT]
> The Service Worker ([public/sw.js](file:///D:/Projects/Aspire1/public/sw.js)) and Web Push Notifications ([src/services/pushNotificationClient.ts](file:///D:/Projects/Aspire1/src/services/pushNotificationClient.ts)) strictly require a valid **HTTPS** context in production (browsers enforce secure context for Service Workers except on `localhost`).
