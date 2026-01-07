# SmartSession - Real-Time Student Monitoring Prototype

SmartSession is a full-stack prototype that demonstrates real-time monitoring of student engagement during online sessions.  
It is built using **React (frontend)** and **Flask (backend)**. The project has two main interfaces:

1. Student Portal - Captures webcam feed and sends it to the backend for analysis.
2. Teacher Dashboard - Receives real-time telemetry and displays student status.


## 💻 Features

### Student Portal
- Webcam capture using browser's MediaDevices API
- Frames sent to backend every second
- Live console logs of analysis data

### Teacher Dashboard
- Live display of student status
  - Focused / Confused / Proctor Alert
- Gaze direction
- Confusion detection
- Optional: Timeline chart for engagement (can be added)

### Backend
- Flask server with `/analyze` endpoint
- Receives frames from student
- Returns student status
- Socket.IO support for real-time updates

---

## ⚡ Installation & Running Prototype

### 1️⃣ Backend

```bash
cd backend
python -m venv venv
pip install -r requirements.txt
python app.py
