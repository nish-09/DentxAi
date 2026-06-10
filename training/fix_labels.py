import os

label_dir = "datasets/yolo_dataset/test/labels"

for file in os.listdir(label_dir):
    if file.endswith(".jpg.txt"):
        new_name = file.replace(".jpg.txt", ".txt")
        os.rename(
            os.path.join(label_dir, file),
            os.path.join(label_dir, new_name)
        )

print("Fixed test labels")