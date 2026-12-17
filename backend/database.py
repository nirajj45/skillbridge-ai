import os
import json
import sqlite3
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "skillbridge.db")

class StorageManager:
    def __init__(self):
        self.supabase_url = os.getenv("SUPABASE_URL", "").strip()
        self.supabase_key = os.getenv("SUPABASE_KEY", "").strip()
        self.supabase = None
        if self.supabase_url and self.supabase_key:
            try:
                from supabase import create_client
                self.supabase = create_client(self.supabase_url, self.supabase_key)
            except Exception as e:
                print(f"Supabase init skipped, using SQLite fallback: {e}")
        self._init_sqlite()

    def _init_sqlite(self):
        conn = sqlite3.connect(DB_PATH)
        cur = conn.cursor()
        cur.execute("""
            CREATE TABLE IF NOT EXISTS student_sessions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_name TEXT,
                target_role TEXT,
                ats_score INTEGER,
                payload_json TEXT,
                created_at TEXT
            )
        """)
        conn.commit()
        conn.close()

    def save_session(self, student_name: str, target_role: str, ats_score: int, payload: dict):
        now = datetime.utcnow().isoformat()
        if self.supabase:
            try:
                self.supabase.table("student_sessions").insert({
                    "student_name": student_name,
                    "target_role": target_role,
                    "ats_score": ats_score,
                    "payload_json": payload,
                    "created_at": now,
                }).execute()
                return "supabase"
            except Exception:
                pass

        conn = sqlite3.connect(DB_PATH)
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO student_sessions (student_name, target_role, ats_score, payload_json, created_at) VALUES (?, ?, ?, ?, ?)",
            (student_name, target_role, ats_score, json.dumps(payload), now),
        )
        conn.commit()
        conn.close()
        return "sqlite"

    def get_recent_sessions(self, limit: int = 5):
        conn = sqlite3.connect(DB_PATH)
        cur = conn.cursor()
        cur.execute(
            "SELECT id, student_name, target_role, ats_score, created_at FROM student_sessions ORDER BY id DESC LIMIT ?",
            (limit,),
        )
        rows = cur.fetchall()
        conn.close()
        return [
            {
                "id": r[0],
                "student_name": r[1],
                "target_role": r[2],
                "ats_score": r[3],
                "created_at": r[4],
            }
            for r in rows
        ]
