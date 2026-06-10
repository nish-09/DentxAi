# backend/model.py
from ultralytics import YOLO

model = YOLO("../runs/detect/train-2/weights/best.pt")