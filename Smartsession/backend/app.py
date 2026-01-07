from flask import Flask
from flask_socketio import SocketIO
import cv2
import base64
import numpy as np
from vision import analyze_frame

app = Flask(__name__)
socketio = SocketIO(app, cors_allowed_origins="*")

@socketio.on("video_frame")
def handle_frame(data):
    encoded = data["frame"]
    decoded = base64.b64decode(encoded)
    npimg = np.frombuffer(decoded, np.uint8)
    frame = cv2.imdecode(npimg, cv2.IMREAD_COLOR)

    result = analyze_frame(frame)

    socketio.emit("telemetry", {
        "student_id": "S1",
        "status": result["status"],
        "attention": result["attention"]
    })

if __name__ == "__main__":
    socketio.run(app, debug=True)
