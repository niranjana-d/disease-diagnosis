from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import tensorflow as tf
from io import BytesIO
from PIL import Image
import numpy as np
import json
import traceback

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model & labels
model = tf.keras.models.load_model("animal_disease_model_finetuned_2710.keras")
with open("class_labels_a.json", "r") as f:
    class_labels = json.load(f)

with open("animal_disease_info.json", "r") as f:
    animal_disease_info = json.load(f)

def predict_animal(image_array: np.ndarray):
    prediction = model.predict(image_array)
    return prediction

@app.post("/diagnose/animal")
async def diagnose_animal(image: UploadFile = File(...)):
    try:
        img_data = await image.read()
        img = Image.open(BytesIO(img_data)).convert("RGB")
        img = img.resize((224, 224))
        img_array = np.expand_dims(np.array(img)/255.0, axis=0)
        
        prediction = predict_animal(img_array)
        idx = str(np.argmax(prediction, axis=1)[0])
        label = class_labels.get(idx, "Unknown")
        info = animal_disease_info.get(label, {
            "cause": "Unknown",
            "first_aid": "Consult vet",
            "precaution": "Monitor health"
        })
        return JSONResponse(content={"prediction": label, **info})
    except Exception as e:
        traceback.print_exc()
        return JSONResponse(content={"error": str(e)}, status_code=500)

@app.get("/")
def root():
    return {"message": "✅ Animal Diagnosis API Running!"}
