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
model = tf.keras.models.load_model("best_human_model.keras")
with open("class_labels_h.json", "r") as f:
    class_labels_h = json.load(f)

with open("human_disease_info.json", "r") as f:
    human_disease_info = json.load(f)

def predict_human(image_array: np.ndarray):
    prediction = model.predict(image_array)
    return prediction

@app.post("/diagnose/human")
async def diagnose_human(image: UploadFile = File(...)):
    try:
        img_data = await image.read()
        img = Image.open(BytesIO(img_data)).convert("RGB")
        img = img.resize((128, 128))
        img_array = np.expand_dims(np.array(img)/255.0, axis=0)
        
        prediction = predict_human(img_array)
        idx = str(np.argmax(prediction, axis=1)[0])
        label = class_labels_h.get(idx, "Unknown")
        info = human_disease_info.get(label, {
            "cause": "Unknown",
            "first_aid": "Consult ophthalmologist",
            "precaution": "Monitor regularly"
        })
        return JSONResponse(content={"prediction": label, **info})
    except Exception as e:
        traceback.print_exc()
        return JSONResponse(content={"error": str(e)}, status_code=500)

@app.get("/")
def root():
    return {"message": "✅ Human Eye Diagnosis API Running!"}
