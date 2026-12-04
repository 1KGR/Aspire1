# Aspire1 RC3 Data Migration Plan & Verification Report
**JSON to Supabase PostgreSQL Migration**
**Document Version:** 1.0 (Pre-Import Audit & Dry-Run Phase)  
**Execution Timestamp:** 2026-09-19T03:23:36+05:30  
**Status:** **AUDIT & DRY-RUN VERIFIED (DATABASE UNMODIFIED)**

---

## 1. Executive Summary

This document specifies the architecture, audit results, and verification metrics for migrating canonical application state from local file-based JSON persistence (`server/data/cloud_db.json`) into the live Supabase PostgreSQL database via Prisma ORM.

The migration tool (`scripts/migrate_json_to_postgres.cjs`) has been upgraded into a three-stage CLI utility supporting `--audit`, `--dry-run`, and `--import`. Both `--audit` and `--dry-run` executions have completed with 100% relational integrity validation.

| Metric | Target / Expected | Actual Audited | Verification Status |
| :--- | :--- | :--- | :--- |
| **Total Collections Analyzed** | 24 | 24 | ✅ Exact Match |
| **Total Relational Records Eligible** | 197 | 197 | ✅ Exact Match |
| **Total Excluded Records (Safety Filtered)** | 26 | 26 | ✅ Exact Match |
| **Primary Key Duplicates Detected** | 0 | 0 | ✅ Zero Collisions |
| **Orphan Relationships in Eligible Set** | 0 | 0 | ✅ 100% Relational Integrity |
| **Database State** | Unmodified | Unmodified | ✅ Pre-Import Safe |

---

## 2. Source & Destination Specifications

### 2.1 Source Data
* **File Path:** `server/data/cloud_db.json`
* **Resolved Local Path:** `c:\Users\GURU_2204\.gemini\antigravity-ide\scratch\exam-prep-platform\server\data\cloud_db.json`
* **Format:** Flat JSON object mapping collection names to record maps or arrays.
* **Integrity:** Valid JSON, all timestamps adhere to ISO 8601 or millisecond epochs.

### 2.2 Destination Database
* **Engine:** PostgreSQL (Supabase Cloud Infrastructure)
* **Host Address:** `aws-0-ap-south-1.pooler.supabase.com`
* **Ports:**
  * Transaction Pooler (Session/App): `6543` via `DATABASE_URL` with `?pgbouncer=true`
  * Direct/Session Pooler (Migration): `5432` via `DIRECT_URL`
* **Schema Migration:** Canonical migration `20260918000000_init` applied (`npx prisma migrate status` reports up to date).
* **Isolation Guarantee:** Writes are routed exclusively through Prisma Client using credentials configured in the workspace `.env`.

---

## 3. Inventory of Eligible & Excluded Records

### 3.1 Eligible Records for Relational Import (197 Total)

| Dependency Order | Collection in JSON | Prisma Model | Table Name | Record Count | Primary Key Strategy | Foreign Key References |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- |
| **1** | `users` | `User` | `users` | **5** | `id` (cuid) | None (Root Entity) |
| **2** | `exam_sources` | `ExamSource` | `exam_sources` | **3** | `id` (slug) | None (Gazette Root) |
| **3** | `sessions` | `UserSession` | `user_sessions` | **45** | `token` (string) | `userId` $\rightarrow$ `users(id)` |
| **4** | `exam_changes` | `ExamChange` | `exam_changes` | **120** | `id` (cuid) | `sourceId` (string identifier) |
| **5** | `notifications` | `Notification` | `notifications` | **14** | `id` (cuid) | `userId` $\rightarrow$ `users(id)` |
| **6** | `progress` | `KnowledgeProgress` | `knowledge_progress` | **1** | Compound (`userId`, `topicId`) | `userId` $\rightarrow$ `users(id)` |
| **7** | `academy_docs` | `AcademyDoc` | `academy_docs` | **2** | `id` / `fileId` (cuid) | `userId` $\rightarrow$ `users(id)` |
| **8** | `production_otps` | `OtpRecord` | `otp_records` | **7** | `contact` (phone/email) | None (Auth Cache) |
| **Total** | | | | **197** | | |

### 3.2 Excluded Records (26 Total)

To prevent foreign-key constraint failures and preserve database hygiene, 26 records are explicitly filtered:

| Collection in JSON | Count | Exclusion Classification | Technical Reason & Preservation Action |
| :--- | :---: | :--- | :--- |
| `notifications` | **3** | `SKIPPED — LEGACY ORPHAN TEST DATA` | Notification items reference legacy test user `"user_default"`. This user does not exist in `db.users`. Attempting relational insertion would violate constraint `notifications_user_id_fkey`. These notifications are preserved in `cloud_db.json` but excluded from PostgreSQL. |
| `deletion_jobs` | **23** | `SKIPPED — HISTORICAL DELETED-USER AUDIT RECORD` | Account deletion records generated during GDPR purge test suites. In `schema.prisma`, `DeletionJob` defines `onDelete: Restrict` against `users(id)`. Because the corresponding user accounts were permanently deleted, importing them would violate relational integrity. They remain preserved in the JSON archive as historical compliance audit records. |
| **Total Excluded** | **26** | | |

### 3.3 Other Non-Relational Collections (Retained in JSON)
* `beta_events` (225 records): High-volume telemetry and analytics events; stored in JSON event streams.
* `source_versions` (2 records): Raw HTML/PDF hash snapshots; historical data retained in archive.
* `user_actions` (1 record): Audit stream item; retained in JSON store.
* 12 Empty Collections (0 records): `preferences`, `exam_targets`, `daily_plans`, `mistakes`, `attempts`, `mock_attempts`, `cards`, `sync_events`, `beta_feedback`, `beta_trust_feedback`, `beta_language_feedback`, `beta_errors`.

---

## 4. Architectural & Safety Principles

### 4.1 Dependency Order
To satisfy PostgreSQL foreign-key constraints, tables are inserted in topological dependency order:
```mermaid
graph TD
    U[1. User] --> S[3. UserSession]
    U --> N[5. Notification]
    U --> KP[6. KnowledgeProgress]
    U --> AD[7. AcademyDoc]
    ES[2. ExamSource] --> EC[4. ExamChange]
    OTP[8. OtpRecord]
```

### 4.2 Idempotency Strategy
* Every entity uses deterministic primary keys (`id`, `token`, `contact`, or `userId_topicId`).
* The import routine uses Prisma `upsert`:
  ```javascript
  await prisma.user.upsert({
    where: { id: user.id },
    create: mappedUser,
    update: mappedUserUpdates,
  });
  ```
* **Guarantee:** Re-running the import command multiple times produces the exact same state without throwing primary key duplicate errors, creating orphan records, or generating random replacement IDs.

### 4.3 Transaction & Isolation Strategy
* Sequential batch loading: Each collection is migrated in its own isolated sequence.
* Detailed progress and error reporting: If any item fails schema validation, the tool logs the exact collection, record ID, and PostgreSQL/Prisma error code, preventing silent failures.
* Non-destructive: The tool executes **zero** `DROP`, `TRUNCATE`, or `DELETE` statements.

### 4.4 Rollback & Recovery Strategy
* Because the migration is strictly additive/upsert-based, existing records are not removed.
* The authoritative JSON file (`server/data/cloud_db.json`) is maintained read-only during migration.
* If an abort occurs mid-import, the database can be queried cleanly using Prisma Studio (`npx prisma studio`) or rolled back by resetting the database (`npx prisma migrate reset` in dev, or re-applying `20260918000000_init`).

---

## 5. Verification Commands & Outputs

### 5.1 Audit Execution (`--audit`)
Command:
```powershell
node scripts/migrate_json_to_postgres.cjs --audit
```
Output:
```text
===============================================================
ASPIRE1 JSON SOURCE DATA AUDIT (--audit)
===============================================================
Source File: C:\Users\GURU_2204\.gemini\antigravity-ide\scratch\exam-prep-platform\server\data\cloud_db.json

Collections Analyzed: 24
Total Unique Users:   5
Total Unique Sources: 3

--- Eligible Relational Records ---
  1. Users:                 5 records
  2. Exam Sources:          3 records
  3. User Sessions:        45 records
  4. Exam Changes:        120 records
  5. Notifications:        14 records
  6. Knowledge Progress:    1 records
  7. Academy Docs:          2 records
  8. OTP Records:           7 records
  -----------------------------------
  TOTAL ELIGIBLE:         197 records

--- Excluded Records (Safety Filter) ---
  - Orphan Notifications:    3 (SKIPPED — LEGACY ORPHAN TEST DATA)
  - Purged Deletion Jobs:   23 (SKIPPED — HISTORICAL DELETED-USER AUDIT RECORD)
  -----------------------------------
  TOTAL EXCLUDED:           26 records

===============================================================
AUDIT VERIFICATION SUMMARY:
- Eligible Records:    197 (Expected: 197) ✅ MATCH
- Excluded Records:    26 (Expected: 26) ✅ MATCH
- Duplicates Detected: 0 ✅
- Orphan Relationships in Eligible Set: 0 ✅
===============================================================
```

### 5.2 Dry-Run Execution (`--dry-run`)
Command:
```powershell
node scripts/migrate_json_to_postgres.cjs --dry-run
```
Output:
```text
===============================================================
ASPIRE1 POSTGRESQL IMPORT DRY-RUN (--dry-run)
NO DATABASE WRITES WILL BE EXECUTED
===============================================================

[1/8] Verifying User mapping & foreign keys...
      ✅ 5 Users mapped successfully (IDs: usr_1789671719490_zawl3, usr_1789747242682_qucbe, usr_1789755468377_kwkx9, usr_1789762085923_n0rcv, usr_1789762085925_eaecb)

[2/8] Verifying ExamSource mapping...
      ✅ 3 Exam Sources mapped successfully (IDs: src_tnpsc_g2_notif_2026, src_tnpsc_g4_planner_2026, src_ssc_cgl_planner_2026)

[3/8] Verifying UserSession foreign key integrity...
      ✅ 45 Sessions mapped (100% reference valid users, 0 orphans)

[4/8] Verifying ExamChange records...
      ✅ 120 Exam Changes mapped (0 duplicates, timestamps valid)

[5/8] Verifying Notification foreign key integrity...
      ✅ 14 Notifications mapped (100% reference valid users, 0 orphans)
      ⚠️  3 Legacy test notifications safely excluded:
         - [SKIPPED — LEGACY ORPHAN TEST DATA] ID: notif_user_default_change_tnpsc_g2_1789675006995 (user: user_default)
         - [SKIPPED — LEGACY ORPHAN TEST DATA] ID: notif_user_default_change_tnpsc_g2_1789675006991 (user: user_default)
         - [SKIPPED — LEGACY ORPHAN TEST DATA] ID: notif_user_default_change_tnpsc_g2_1789675006988 (user: user_default)

[6/8] Verifying KnowledgeProgress foreign key integrity...
      ✅ 1 Knowledge Progress record mapped (user: usr_1789755468377_kwkx9, topic: polity-fundamental-rights)

[7/8] Verifying AcademyDoc foreign key integrity...
      ✅ 2 Academy Documents mapped (user: usr_1789762085923_n0rcv)

[8/8] Verifying OTP Records...
      ✅ 7 OTP Records mapped (contacts unique)

[Exclusion Verification]
      ⚠️  23 Purged Deletion Jobs safely excluded from relational import:
         - [SKIPPED — HISTORICAL DELETED-USER AUDIT RECORD] JobID: del_1789755431794_9tqjv (purged user: usr_1789755431775_eccqu)
         - [SKIPPED — HISTORICAL DELETED-USER AUDIT RECORD] JobID: del_1789755492859_7dsok (purged user: usr_1789755468376_7axyt)
         - [SKIPPED — HISTORICAL DELETED-USER AUDIT RECORD] JobID: del_1789755595532_a3lgr (purged user: usr_1789755586700_1v5dj)
         ... and 20 additional purged test records preserved in JSON archive.

===============================================================
DRY-RUN SIMULATION RESULTS:
  - Total Eligible Records for PostgreSQL Import: 197
  - Total Excluded Records (Safety Protected):    26
  - Foreign-Key Violations:                       0
  - Primary-Key Collisions:                       0
  - Proposed Upsert Strategy:                     DETERMINISTIC ID MATCHING
  - Database Status:                              UNMODIFIED (DRY-RUN)
===============================================================
```

---

## 6. Live Import Execution Command (Ready on Approval)

When approved, the live import command to execute is:
```powershell
node scripts/migrate_json_to_postgres.cjs --import
```

*(Note: Live import has not been executed in this phase; the database remains in its clean post-migration state).*
