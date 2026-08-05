# 🌿 CottonAI
## AI-Powered Cotton Crop Monitoring & Health Prediction Platform

<p align="center">
  <b>An intelligent web application that integrates multiple Deep Learning models for cotton crop monitoring, disease diagnosis, pest detection, image segmentation, and crop health analysis.</b>
</p>

> **Note:** This project is designed for **local execution** and demonstrates the integration of multiple Deep Learning models into a production-style web application.

---

# 📖 Overview

CottonAI is an AI-powered crop monitoring platform developed to assist in analyzing cotton plant health using Computer Vision and Deep Learning.

The application combines multiple independently trained AI models into a single interactive dashboard capable of:

- 🌱 Cotton Plant Health Analysis
- 🦠 Leaf Disease Classification
- 🐛 Pest Detection
- 🎯 Cotton Boll Detection
- 🧩 Image Segmentation
- 📊 Health Score Calculation
- 📈 Crop Health Dashboard
- 🌾 Yield Estimation
- 💡 AI-Based Recommendations

---

# ✨ Features

- Upload cotton plant and branch images
- Automatic AI-based crop analysis
- YOLO object detection
- Deep Learning disease classification
- Pest identification
- Semantic image segmentation
- Interactive health dashboard
- Crop health score
- Yield estimation
- Treatment recommendations
- Modern React-based user interface

---

# 🏗️ System Architecture

```text
                User Uploads Images
                        │
                        ▼
            React + Vite Frontend
                        │
                        ▼
                Python Backend
                        │
      ┌─────────────────┼──────────────────┐
      ▼                 ▼                  ▼
 YOLO Detection   Disease Classifier   U-Net Segmentation
      │                 │                  │
      └─────────────────┼──────────────────┘
                        ▼
           Crop Health Analysis Engine
                        │
                        ▼
      Interactive Dashboard & Report
```

---

# 🤖 AI Pipeline

```text
Image Upload
      │
      ▼
Object Detection (YOLO)
      │
      ▼
Disease Classification
      │
      ▼
Pest Classification
      │
      ▼
Image Segmentation
      │
      ▼
Health Score Calculation
      │
      ▼
Yield Estimation
      │
      ▼
Recommendations & Report
```

---

# 🧠 Deep Learning Models

| Model | Purpose |
|--------|----------|
| YOLO | Cotton object detection |
| EfficientNetB1 | Leaf disease classification |
| VGG16 (Fine-Tuned) | Pest classification |
| U-Net | Cotton plant segmentation |

---

# 💻 Tech Stack

| Category | Technology |
|-----------|------------|
| Frontend | React.js + Vite |
| Backend | Python |
| AI Framework | TensorFlow / Keras |
| Object Detection | YOLO |
| Segmentation | U-Net |
| Classification | EfficientNetB1 |
| CNN | VGG16 |
| Image Processing | OpenCV |
| Styling | CSS3 |

---

# 📁 Project Structure

```text
Cotton-Health-Monitoring/
│
├── backend/
│   ├── models/
│   ├── main.py
│   ├── pipeline.py
│   ├── utils.py
│   └── requirements.txt
│
├── model/
│   ├── YOLO Model
│   ├── Classification Models
│   └── Segmentation Model
│
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── data/
│   ├── utils/
│   └── assets/
│
├── package.json
├── vite.config.js
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/ryankaram12-create/Cotton-Health-Monitoring.git

cd Cotton-Health-Monitoring
```

---

## Install Frontend Dependencies

```bash
npm install
```

Run the frontend:

```bash
npm run dev
```

---

## Install Backend Dependencies

```bash
cd backend

pip install -r requirements.txt

python main.py
```

---

# 📊 Workflow

1. Launch the backend server.
2. Start the React frontend.
3. Upload cotton plant images.
4. The AI pipeline processes the images.
5. View the generated dashboard and health report.

---

# 📈 Output

The system provides:

- Cotton Boll Detection
- Leaf Disease Prediction
- Pest Identification
- Image Segmentation
- Crop Health Score
- Health Dashboard
- Yield Estimation
- AI-Based Recommendations

---

# 📚 Model Development

The Deep Learning models used in this web application were **trained, evaluated, and analyzed** in a separate repository.

### 🔗 Training Repository

**Cotton_Analysis**

https://github.com/ryankaram12-create/Cottan_Analysis

The training repository contains:

- Dataset preprocessing
- Model training
- Hyperparameter tuning
- Performance evaluation
- Comparative analysis
- Experimental results

This repository focuses only on deploying those trained models within an interactive web application.

---

# 🔮 Future Improvements

- Cloud Deployment
- User Authentication
- Database Integration
- Mobile Application
- Real-Time Camera Support
- PDF Report Generation
- Multi-Language Support
- Farmer Record Management

---

# 📷 Screenshots

> Add screenshots of the following pages:

- Home Page
- Image Upload
- Detection Results
- Segmentation Results
- Health Dashboard
- Recommendation Panel

Example:

```markdown
## Home Page

![Home](screenshots/home.png)

## Dashboard

![Dashboard](screenshots/dashboard.png)
```

---

# 📄 License

This project is intended for **educational and research purposes**.

---

# 👨‍💻 Author

**Ryan Attri**

B.Tech Computer Science Engineering

Deep Learning • Computer Vision • Artificial Intelligence

GitHub:
https://github.com/ryankaram12-create

---

## ⭐ Support

If you found this project useful, please consider **starring ⭐ the repository**.

It helps others discover the project and motivates further development.
