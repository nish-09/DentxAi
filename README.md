
# 🦷 DentXAI — AI Dental Diagnostic Assistant

DentXAI is an AI-powered dental diagnostic web application that detects dental issues from X-ray or tooth images using a trained YOLOv8 deep learning model.  
It provides visual detection, medical-style explanations, advice, and comparative analysis between healthy and affected teeth.

---

## 🚀 Features

### 🧠 AI Detection
- Detects dental conditions from images:
  - Tooth
  - Caries (tooth decay)
  - Cavity
  - Crack
- Uses a trained YOLOv8 object detection model

### 📊 Medical Insights
- AI-generated diagnosis summary
- Confidence scores for each detection
- Severity estimation (Low / Medium / High)

### 🏥 Medical Guidance
- Simple dental care advice
- Oral hygiene recommendations
- When to consult a dentist

### 🖼️ Visual Comparison
- Side-by-side comparison:
  - Healthy teeth reference
  - User uploaded image
- Highlighted differences

### 🌐 Web Application
- No login required
- Drag & drop image upload
- Real-time inference
- Clean medical dashboard UI

---

## 🧠 Model Information

- Architecture: YOLOv8 (Ultralytics)
- Task: Object Detection
- Trained on dental X-ray dataset
- Classes:
  - Tooth
  - Caries
  - Cavity
  - Crack

### 📁 Model Path
```

runs/detect/train-2/weights/best.pt

```

---

## ⚙️ Tech Stack

### Frontend
- React (or modern JS framework)
- Custom UI system: `stitch_dentxai_ai_diagnostic_platform`
- HTML/CSS/JavaScript

### Backend
- FastAPI (Python)
- Ultralytics YOLOv8
- OpenCV, Pillow

### AI/ML
- YOLOv8 object detection model
- Custom-trained on dental dataset

---

## 📁 Project Structure

```

DentXAI/
│
├── backend/
│   ├── main.py
│   ├── model.py
│   ├── utils.py
│   ├── uploads/
│
├── frontend/
│   ├── src/
│   ├── public/
│
├── runs/
│   └── detect/train-2/weights/best.pt
│
├── datasets/
└── README.md

````

---

## 🔁 System Workflow

```
User uploads dental image
        ↓
Frontend sends image to backend
        ↓
FastAPI backend processes request
        ↓
YOLOv8 model performs inference
        ↓
Detections returned (bounding boxes + labels)
        ↓
Frontend displays:
   - Detection overlay
   - Diagnosis
   - Medical advice
   - Comparison view
````

---

## 🚀 How to Run Locally

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/DentXAI.git
cd DentXAI
```

---

### 2️⃣ Setup Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

API docs:

```
http://127.0.0.1:8000/docs
```

---

### 3️⃣ Setup Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

## 🧪 API Endpoint

### POST `/predict`

Upload an image and receive detections.

**Response:**

```json
{
  "detections": [
    {
      "class": "Caries",
      "confidence": 0.87,
      "bbox": [x1, y1, x2, y2]
    }
  ],
  "summary": "Caries detected in molar region",
  "advice": "Maintain oral hygiene and consult a dentist if pain persists"
}
```

---

## 📌 Future Improvements

* 🧠 RAG-based dental knowledge assistant
* 📄 Auto-generated PDF dental reports
* 📊 Severity prediction model
* ☁️ Cloud deployment (Vercel + Render)
* 📱 Mobile-friendly version
* 🏥 Patient history tracking system

---

## ⚠️ Disclaimer

DentXAI is an AI-assisted diagnostic tool and is **not a replacement for professional dental consultation**.
Always consult a licensed dentist for medical decisions.

---

## 👨‍💻 Author

Built as a personal AI + Computer Vision project for learning and research in:

* Deep Learning
* Medical AI
* Full-stack AI systems

---

## ⭐ If you like this project

Give it a star ⭐ and feel free to contribute or extend it.