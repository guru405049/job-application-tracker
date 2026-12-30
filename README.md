# Job Application Tracker

Personal project by Poojala Saiguru.
Skills: React.js, Python (Flask), SQL, Git/GitHub.

Track companies, roles, application status, interview dates and preparation notes.

## How to run

### 1. Backend (Python)
```bash
cd backend
pip install -r requirements.txt
python app.py
```
Backend runs at http://localhost:5000
It uses SQLite by default (job_tracker.db is created automatically),
so you can start without setting up MySQL. The MySQL version of the
schema is in database/schema.sql for when you want to switch.

### 2. Frontend (React)
First create a Vite React app if you have not already:
```bash
npm create vite@latest frontend -- --template react
```
Then copy the files from this pack's frontend/src/ into your app's src/
(replace App.jsx and App.css), then:
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## Features
- Add a job application (company, role, status, dates, notes)
- View all applications
- Search by company or role
- Filter by status (Applied, Interview, Offer, Rejected)
- Update status, delete application
- Dashboard counts: total, interviews, offers

## Interview explanation (simple)
"This project helps job seekers track every application in one place.
The frontend is built with React, the backend API with Python Flask,
and data is stored in a SQL database. I built REST APIs for create,
read, update and delete operations, and used search and filtering
so users can find applications quickly."

## What I am learning
React components/state, Flask REST APIs (CRUD) and SQL schema design.
This is a personal learning project I am building and running step by step,
not a production system.
