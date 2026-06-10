from ultralytics import YOLO

model = YOLO("yolov8m.pt")

model.train(
    data="datasets/yolo_dataset/data.yaml",
    epochs=20,
    imgsz=640,
    batch=16,
    project="DentXAI_runs",
    name="caries_detector"
)