-- Job Application Tracker - MySQL schema
-- Use this when you switch the backend from SQLite to MySQL.

CREATE DATABASE IF NOT EXISTS job_tracker;
USE job_tracker;

CREATE TABLE IF NOT EXISTS applications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    company VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Applied',
    applied_date DATE,
    interview_date DATE,
    notes TEXT
);

-- Sample queries (good for interviews)
-- 1. All applications, newest first
SELECT * FROM applications ORDER BY id DESC;

-- 2. Count applications by status
SELECT status, COUNT(*) AS total FROM applications GROUP BY status;

-- 3. Upcoming interviews
SELECT company, role, interview_date
FROM applications
WHERE status = 'Interview' AND interview_date >= CURDATE()
ORDER BY interview_date;

-- 4. Search by company name
SELECT * FROM applications WHERE company LIKE '%tech%';
