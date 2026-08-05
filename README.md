# 🌿 CottonAI – Intelligent Cotton Crop Monitoring & Health Prediction System

An AI-powered web application for **cotton crop monitoring, disease analysis, pest detection, and health prediction** using multiple Deep Learning models. The application provides an intuitive interface for farmers, researchers, and students to analyze cotton plant images and generate comprehensive health reports.

> ⚠️ This project is intended for **local execution** and demonstrates the integration of multiple Deep Learning models into a production-style web application.

---

## 📌 Features

- 🌱 Cotton Plant Health Analysis
- 🦠 Leaf Disease Classification
- 🐛 Pest Detection
- 🎯 Cotton Boll Detection
- 🧩 Image Segmentation
- 📊 Health Score Calculation
- 📈 Crop Health Dashboard
- 🌾 Yield Estimation
- 💡 Treatment Recommendations
- 📄 Comprehensive Analysis Report

---

## 🏗️ System Architecture

```
                User Uploads Images
                       │
                       ▼
          ┌────────────────────────┐
          │   React + Vite Frontend │
          └────────────────────────┘
                       │
                       ▼
          ┌────────────────────────┐
          │     Python Backend      │
          └────────────────────────┘
                       │
       ┌───────────────┼────────────────┐
       ▼               ▼                ▼
 YOLO Detection   Disease Model   Segmentation Model
       │               │                │
       └───────────────┼────────────────┘
                       ▼
          Health Analysis & Report
                       ▼
              Interactive Dashboard
```

---

# 🚀 Technologies Used

## Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3

## Backend

- Python
- NumPy
- OpenCV

## Deep Learning

- TensorFlow / Keras
- YOLO
- U-Net
- EfficientNetB1
- VGG16 (Fine-tuned CNN)

---

# 📂 Project Structure

```
Cotton-Health-Monitoring
│
├── backend/
│   ├── models/
│   ├── pipeline.py
│   ├── main.py
│   └── requirements.txt
│
├── model/
│   ├── YOLO Model
│   ├── Disease Classification Model
│   ├── Segmentation Model
│
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── data/
│
├── README.md
└── package.json
```

---

# 🤖 Deep Learning Models

This project integrates multiple trained AI models:

| Model | Purpose |
|--------|----------|
| YOLO | Cotton object detection |
| EfficientNetB1 | Leaf disease classification |
| VGG16 (Fine-tuned) | Pest classification |
| U-Net | Image segmentation |

---

# 🖥️ Installation

## Clone Repository

```bash
git clone https://github.com/ryankaram12-create/Cotton-Health-Monitoring.git
```

Move into the project folder:

```bash
cd Cotton-Health-Monitoring
```

---

## Backend Setup

```bash
cd backend

pip install -r requirements.txt

python main.py
```

---

## Frontend Setup

```bash
npm install

npm run dev
```

---

# 🧪 Usage

1. Start the backend server.
2. Start the React frontend.
3. Upload the required cotton plant images.
4. Wait for the AI pipeline to complete.
5. View the generated health report and recommendations.

---

# 📊 Output

The application provides:

- Disease Prediction
- Pest Identification
- Cotton Boll Detection
- Segmentation Results
- Health Score
- Crop Health Dashboard
- Yield Estimation
- AI-Based Recommendations

---

# 📚 Model Training

The Deep Learning models used in this application were trained, evaluated, and analyzed separately.

👉 Training Repository:

**Cotton_Analysis**

https://github.com/ryankaram12-create/Cottan_Analysis

This repository focuses only on deploying the trained models within an interactive web application.

---

# 🔮 Future Improvements

- Cloud Deployment
- User Authentication
- Database Integration
- Real-time Camera Support
- Mobile Application
- Multi-language Support
- Farmer History Tracking
- Report Export (PDF)

---

# 📸 Screenshots

> Add screenshots of:

- Home Page
- Upload Interface
- Detection Results
- Segmentation Results
- Health Dashboard

---

# 📜 License

This project is released for educational and research purposes.

---

# 👨‍💻 Author

**Ryan Attri**

B.Tech Computer Science Engineering

Deep Learning • Computer Vision • AI Research

GitHub:
https://github.com/ryankaram12-create

---

## ⭐ If you found this project useful, consider giving it a Star!
