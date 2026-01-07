import cv2

face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
)

def analyze_frame(frame):
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(gray, 1.3, 5)

    if len(faces) == 0:
        return {
            "status": "alert",
            "attention": 0.0
        }

    attention = min(1.0, 0.6 + (len(faces) * 0.1))

    if attention > 0.7:
        status = "focused"
    else:
        status = "confused"

    return {
        "status": status,
        "attention": attention
    }
