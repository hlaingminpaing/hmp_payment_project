# CMW Payment System

This repository contains a simple payment proof submission system (backend in Node.js + Sequelize, frontend in React). It supports multiple wallets (KPay, Wave, Bank accounts), admin dashboard to approve/reject, and Telegram notifications.

This package includes:
- `backend/` - Express + Sequelize backend for API and file uploads
- `frontend/` - React single-page app
- `backend/db-schema.sql` - SQL schema for Postgres (AWS RDS)

## Quick local run (development)

1. Backend

- cd backend
- copy `.env.example` to `.env` and edit DB credentials (or use local Postgres)
- install dependencies: `npm install`
- create uploads folder: `mkdir uploads` inside backend
- run DB sync and seed: `npm run migrate` (this will create default admin)
- start server: `npm run dev`

2. Frontend

- cd frontend
- `npm install`
- create `.env` with `REACT_APP_API=http://localhost:4000`
- `npm start`

Open frontend at http://localhost:3000

Default admin created by sync script:
- email: admin@cmw.local
- password: password

## Deploy to AWS (Elastic Beanstalk + RDS)

1. Create an RDS Postgres instance.
   - Choose instance class, database name (e.g. cmwdb), username and password.
   - Configure security group to allow inbound from Elastic Beanstalk.

2. Prepare backend for Elastic Beanstalk
   - In `backend`, set environment variables (in Elastic Beanstalk console): DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS, JWT_SECRET, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, UPLOAD_DIR=uploads
   - Make sure EB instance role has permissions to access S3 if you plan to use S3 for uploads.

3. Zip and deploy
   - From `backend` folder zip contents and upload to Elastic Beanstalk (Node.js platform).
   - Or use `eb init` and `eb create` commands.

4. Migrate DB
   - After instances are up, run the `node src/sync.js` script on the EB instance or run it locally against RDS to create tables and default admin.

5. Serve frontend
   - Option A: Build frontend (`npm run build`) and serve static files from S3 + CloudFront, or
   - Option B: Serve from Elastic Beanstalk by copying `frontend/build` into `backend/public` and adding static serving.

## Notes
- This project uses file uploads to backend `uploads/` directory by default. For production, use S3 and set `qr_image_url` to S3 URL.
- Telegram notifications require `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` env vars.
- Security: change JWT secret, secure RDS access, enable HTTPS.

## Files
See `backend` and `frontend` folders for source files.


