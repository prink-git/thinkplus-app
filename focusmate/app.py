from flask import Flask, render_template, request, jsonify, send_file
import sqlite3
from datetime import datetime
import pandas as pd
import requests
from io import BytesIO
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from collections import Counter

app = Flask(__name__)

def init_db():
    conn = sqlite3.connect('data/sessions.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS sessions (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    session_type TEXT,
                    duration INTEGER,
                    completed_at TEXT
                )''')
    c.execute('''CREATE TABLE IF NOT EXISTS preferences (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    theme TEXT DEFAULT 'light'
                )''')
    c.execute("SELECT COUNT(*) FROM preferences")
    if c.fetchone()[0] == 0:
        c.execute("INSERT INTO preferences (theme) VALUES ('light')")
    conn.commit()
    conn.close()

init_db()

def analyze_productivity():
    conn = sqlite3.connect('data/sessions.db')
    c = conn.cursor()
    c.execute("SELECT completed_at FROM sessions WHERE session_type='focus'")
    rows = c.fetchall()
    conn.close()
    if not rows:
        return "No data yet!"
    days = [datetime.fromisoformat(row[0]).strftime('%A') for row in rows]
    day_counts = Counter(days)
    best_day = max(day_counts, key=day_counts.get)
    return f"You focused best on {best_day}s!"

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/chart_data')
def chart_data():
    conn = sqlite3.connect('data/sessions.db')
    c = conn.cursor()
    c.execute("SELECT session_type, COUNT(*) FROM sessions GROUP BY session_type")
    sessions_by_type = c.fetchall()
    c.execute("SELECT completed_at FROM sessions WHERE session_type='focus'")
    focus_rows = c.fetchall()
    conn.close()
    days = [datetime.fromisoformat(row[0]).strftime('%A') for row in focus_rows]
    day_counts = dict(Counter(days))
    return jsonify({"sessions_by_type": sessions_by_type, "day_counts": day_counts})

@app.route('/save_session', methods=['POST'])
def save_session():
    data = request.json
    session_type = data.get('session_type')
    duration = data.get('duration')
    conn = sqlite3.connect('data/sessions.db')
    c = conn.cursor()
    c.execute("INSERT INTO sessions (session_type, duration, completed_at) VALUES (?, ?, ?)",
              (session_type, duration, datetime.now().isoformat()))
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})

@app.route('/stats')
def stats():
    conn = sqlite3.connect('data/sessions.db')
    c = conn.cursor()
    c.execute("SELECT session_type, COUNT(*) FROM sessions GROUP BY session_type")
    data = c.fetchall()
    conn.close()
    insights = analyze_productivity()
    return jsonify({"stats": data, "insights": insights})

@app.route('/quote')
def quote():
    try:
        response = requests.get("https://zenquotes.io/api/random")
        quote_data = response.json()[0]
        quote = f"{quote_data['q']} — {quote_data['a']}"
    except Exception:
        quote = "Stay focused and keep pushing forward! — FocusMate"
    return jsonify({"quote": quote})

@app.route('/toggle_theme', methods=['POST'])
def toggle_theme():
    data = request.json
    theme = data.get('theme')
    conn = sqlite3.connect('data/sessions.db')
    c = conn.cursor()
    c.execute("UPDATE preferences SET theme = ? WHERE id = 1", (theme,))
    conn.commit()
    conn.close()
    return jsonify({"status": "theme updated"})

@app.route('/get_theme')
def get_theme():
    conn = sqlite3.connect('data/sessions.db')
    c = conn.cursor()
    c.execute("SELECT theme FROM preferences WHERE id = 1")
    theme = c.fetchone()[0]
    conn.close()
    return jsonify({"theme": theme})

@app.route('/export_csv')
def export_csv():
    conn = sqlite3.connect('data/sessions.db')
    df = pd.read_sql_query("SELECT * FROM sessions", conn)
    conn.close()
    output = BytesIO()
    df.to_csv(output, index=False)
    output.seek(0)
    return send_file(output, mimetype="text/csv", as_attachment=True, download_name="FocusMate_Sessions.csv")

@app.route('/export_pdf')
def export_pdf():
    conn = sqlite3.connect('data/sessions.db')
    c = conn.cursor()
    c.execute("SELECT session_type, duration, completed_at FROM sessions")
    data = c.fetchall()
    conn.close()
    insights = analyze_productivity()
    buffer = BytesIO()
    pdf = canvas.Canvas(buffer, pagesize=letter)
    width, height = letter
    pdf.setTitle("FocusMate Productivity Report")
    pdf.setFont("Helvetica-Bold", 18)
    pdf.drawString(150, height - 60, "FocusMate Report")
    pdf.setFont("Helvetica", 12)
    pdf.drawString(50, height - 100, f"Generated on: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    pdf.drawString(50, height - 130, f"Total Sessions: {len(data)}")
    pdf.drawString(50, height - 150, f"AI Insight: {insights}")
    y = height - 190
    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(50, y, "Session Type")
    pdf.drawString(180, y, "Duration (min)")
    pdf.drawString(320, y, "Completed At")
    pdf.line(50, y - 2, 550, y - 2)
    pdf.setFont("Helvetica", 10)
    for row in data[:25]:
        y -= 20
        if y < 50:
            pdf.showPage()
            y = height - 50
        pdf.drawString(50, y, row[0])
        pdf.drawString(190, y, str(row[1]))
        pdf.drawString(320, y, row[2][:19])
    pdf.save()
    buffer.seek(0)
    return send_file(buffer, as_attachment=True, download_name="FocusMate_Report.pdf", mimetype='application/pdf')

if __name__ == '__main__':
    app.run(debug=True)
