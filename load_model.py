import os
import tensorflow as tf

print("Loading AI Model...")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "models", "ayurpulse_hair_model_v1_mobilenetv2.keras")

try:
    model = tf.keras.models.load_model(MODEL_PATH, compile=False)
    print("✅ Model loaded!")
except Exception as e:
    exit(f"❌ Model Error: {e}")
