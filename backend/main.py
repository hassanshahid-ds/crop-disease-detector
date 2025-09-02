from fastapi import FastAPI, File, UploadFile
import requests
import numpy as np
from PIL import Image
import io
from sqlalchemy import create_engine, text

app = FastAPI()

# TensorFlow Serving endpoint
TF_SERVING_URL = "http://localhost:8501/v1/models/crop_model:predict"

# Labels (model classes)
CLASS_NAMES = [
    "Potato_Early_blight",
    "Potato_Late_blight",
    "Potato_healthy",
    "Tomato_Early_blight",
    "Tomato_Late_blight",
    "Tomato_Leaf_Mold",
    "Tomato_Septoria_leaf_spot",
    "Tomato_healthy",
    "Wheat_BrownRust",
    "Wheat_Healthy",
    "Wheat_YellowRust",
    "maize_Common_Rust",
    "maize_Gray_Leaf_Spot",
    "maize_Healthy",
    "maize_blight",  # ✅ spelling fix
    "rice_bacterial_leaf_blight",
    "rice_brown_spot",
    "rice_healthy",
    "rice_leaf_blast",
    "rice_leaf_scald",
    "rice_narrow_brown_spot"
]

# ✅ PostgreSQL connection (update with your credentials)
DATABASE_URL = "postgresql://postgres:hassan@localhost:5432/crop_disease"
engine = create_engine(DATABASE_URL)


def preprocess_image(image_bytes):
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    image = image.resize((224, 224))  
    img_array = np.array(image) / 255.0
    img_array = np.expand_dims(img_array, axis=0)  
    return img_array


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    # Read file
    image_bytes = await file.read()

    # Preprocess image
    img_array = preprocess_image(image_bytes)

    # Model se predict karna
    payload = {"instances": img_array.tolist()}
    response = requests.post(TF_SERVING_URL, json=payload)

    if response.status_code != 200:
        return {"error": "Prediction failed", "details": response.text}

    predictions = response.json()["predictions"][0]

    # Best class
    class_idx = int(np.argmax(predictions))
    confidence = float(np.max(predictions))
    disease_name = CLASS_NAMES[class_idx]

    # ✅ Disease ka detail DB se fetch karna
    with engine.connect() as conn:
        result = conn.execute(
            text("SELECT disease_name, symptoms, cause, treatment, prevention FROM diseases WHERE disease_name = :name"),
            {"name": disease_name}
        ).mappings().first()

    if result:
        return {
            "class": disease_name,
            "confidence": confidence,
            "details": {
                "symptoms": result["symptoms"],
                "cause": result["cause"],
                "treatment": result["treatment"],
                "prevention": result["prevention"]
            }
        }
    else:
        return {
            "class": disease_name,
            "confidence": confidence,
            "details": "No extra details found in database"
        }
