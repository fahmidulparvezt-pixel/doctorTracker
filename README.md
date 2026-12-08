# Doctor Tracker

## Description
Doctor Tracker is a secure admin portal for managing doctors and their patients. Admins sign in, create doctors, attach/edit/remove patients, search/filter/paginate every list, and monitor the practice through a dashboard of aggregated analytics and charts.

## Setup Guide
Prerequisites: Node 18+, a running MongoDB (local or Atlas).
```bash
# 1. API
cd server && cp .env.example .env     # edit values
npm install && npm run dev            # http://localhost:5000 (seeds the admin from ADMIN_EMAIL / ADMIN_PASSWORD)
# 2. Client
cd ../client && cp .env.example .env.local
npm install && npm run dev            # http://localhost:3000
```
Login with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `server/.env`.

## System Architecture
```
Browser (Next.js App Router, Recharts)
   |  fetch + Bearer JWT (REST)
   v
Express API -- zod validation -- JWT middleware -- routes
   |  Mongoose (lean queries, indexes, aggregation pipelines)
   v
MongoDB: users | doctors | patients (patient.doctor -> doctor._id)
```
Folders: `server/src/{models,routes,index}.js`; `client/app` (pages), `client/components` (reusable UI), `client/lib` (api + hooks).

## Technical Decisions
1. **Server-side filtering + pagination with compound indexes.** Every list endpoint builds one filter, runs `find().skip().limit().lean()` and `countDocuments()` in parallel, backed by indexes (`doctor+createdAt`, `condition+createdAt`, `specialization+createdAt`, `createdAt`). The client never loads full collections, so cost stays flat as data grows.
2. **Aggregation pipelines for analytics + one reusable `PatientManager`.** Dashboard numbers come from `$group`/`$lookup` in MongoDB (not JS loops), with `estimatedDocumentCount` for totals. The same `PatientManager` component powers the Patients page and the per-doctor view (`doctorId` prop), avoiding duplicated logic; search is debounced to cut requests.

## Visual Evidence
Add desktop and mobile screenshots here (`docs/desktop.png`, `docs/mobile.png`).
