"""
Job Application Tracker - Backend API
Skills: Python, Flask, SQL (SQLite by default, MySQL schema included)

Run:
    pip install -r requirements.txt
    python app.py
API base: http://localhost:5000
"""
import sqlite3
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allow React (localhost:5173) to call this API

DB = "job_tracker.db"


def get_db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            company TEXT NOT NULL,
            role TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'Applied',
            applied_date TEXT,
            interview_date TEXT,
            notes TEXT
        )
        """
    )
    conn.commit()
    conn.close()


# CREATE - add a new application
@app.route("/api/applications", methods=["POST"])
def add_application():
    data = request.get_json()
    conn = get_db()
    cur = conn.execute(
        "INSERT INTO applications (company, role, status, applied_date, interview_date, notes) VALUES (?, ?, ?, ?, ?, ?)",
        (
            data["company"],
            data["role"],
            data.get("status", "Applied"),
            data.get("applied_date"),
            data.get("interview_date"),
            data.get("notes", ""),
        ),
    )
    conn.commit()
    new_id = cur.lastrowid
    conn.close()
    return jsonify({"message": "Application added", "id": new_id}), 201


# READ - list all applications (supports ?search= and ?status=)
@app.route("/api/applications", methods=["GET"])
def list_applications():
    search = request.args.get("search", "")
    status = request.args.get("status", "")
    query = "SELECT * FROM applications WHERE (company LIKE ? OR role LIKE ?)"
    params = [f"%{search}%", f"%{search}%"]
    if status:
        query += " AND status = ?"
        params.append(status)
    query += " ORDER BY id DESC"
    conn = get_db()
    rows = conn.execute(query, params).fetchall()
    conn.close()
    return jsonify([dict(r) for r in rows])


# UPDATE - change status / details of one application
@app.route("/api/applications/<int:app_id>", methods=["PUT"])
def update_application(app_id):
    data = request.get_json()
    conn = get_db()
    conn.execute(
        "UPDATE applications SET company=?, role=?, status=?, applied_date=?, interview_date=?, notes=? WHERE id=?",
        (
            data["company"],
            data["role"],
            data.get("status", "Applied"),
            data.get("applied_date"),
            data.get("interview_date"),
            data.get("notes", ""),
            app_id,
        ),
    )
    conn.commit()
    conn.close()
    return jsonify({"message": "Application updated"})


# DELETE - remove one application
@app.route("/api/applications/<int:app_id>", methods=["DELETE"])
def delete_application(app_id):
    conn = get_db()
    conn.execute("DELETE FROM applications WHERE id = ?", (app_id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Application deleted"})


# STATS - dashboard counts
@app.route("/api/stats", methods=["GET"])
def stats():
    conn = get_db()
    total = conn.execute("SELECT COUNT(*) FROM applications").fetchone()[0]
    interviews = conn.execute(
        "SELECT COUNT(*) FROM applications WHERE status = 'Interview'"
    ).fetchone()[0]
    offers = conn.execute(
        "SELECT COUNT(*) FROM applications WHERE status = 'Offer'"
    ).fetchone()[0]
    conn.close()
    return jsonify({"total": total, "interviews": interviews, "offers": offers})


if __name__ == "__main__":
    init_db()
    app.run(debug=True, port=5000)
