# 🌱 Crop Disease Detection System  

AI-powered system to detect crop diseases from leaf images using **Deep Learning (TensorFlow)** with a **FastAPI backend**, **Next.js frontend**, and **PostgreSQL database**.  

---

## 🚀 Features  
- Upload crop leaf image → get instant disease prediction  
- Confidence score for predictions  
- Fetches disease details from PostgreSQL DB (cause, symptoms, treatment, instructions)  
- Modern frontend built with **Next.js + TailwindCSS**  
- REST API with **FastAPI** for model inference  

---

## 📂 Project Structure  
CROP_DETECTOR/
│── backend/ # FastAPI backend (ML model + DB integration)
│ └── main.py
│── crop-disease-pro/ # Next.js frontend
│── cenv/ # Python virtual environment (ignore in repo)
│── images/ # Screenshots
│ ├── home.png
│ ├── predict.png
│ └── description.png
│── README.md



## ⚙️ Tech Stack  
- **Frontend:** Next.js, TypeScript, TailwindCSS  
- **Backend:** FastAPI, Python  
- **ML Model:** TensorFlow (image classification)  
- **Database:** PostgreSQL  

---

## 🖥️ Installation & Setup  

### 1️⃣ Clone Repo  

git clone https://github.com/hassanshahid-ds/crop-disease-detector.git
cd crop-disease-detector

2️⃣ Backend Setup (FastAPI)

cd backend
pip install -r requirements.txt
uvicorn main:app --reload

3️⃣ Frontend Setup (Next.js)

cd crop-disease-pro
npm install
npm run dev

🧪 Example API Response
{
  "predicted_class": "Potato___Early_blight",
  "confidence": 0.92,
  "details": {
    "symptoms": "Dark spots with concentric rings...",
    "cause": "Fungal infection caused by Alternaria solani",
    "treatment": "Use fungicide sprays...",
    "instructions": "Avoid overhead watering..."
  }
}
📸 Screenshots
🏠 Home Page

![Alt Text](images/home.png)


📊 Prediction Result

![Alt Text](images/predict.png)

📖 Description Page

# Not a full page screenshot, just an example of how description looks 

![Alt text](images/description.png)



📜 License
This project is licensed under the MIT License.

🔗 GitHub Repo: Crop Disease Detector

















