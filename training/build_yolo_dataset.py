import os
import json
import shutil

SRC = "datasets/dental"
DEST = "datasets/yolo_dataset"

def create_dirs():
    for split in ["train", "test"]:
        os.makedirs(f"{DEST}/{split}/images", exist_ok=True)
        os.makedirs(f"{DEST}/{split}/labels", exist_ok=True)

def get_classes():
    classes = {}
    for split in ["train", "test"]:
        ann_dir = f"{SRC}/{split}/ann"
        for file in os.listdir(ann_dir):
            data = json.load(open(os.path.join(ann_dir, file)))
            for obj in data["objects"]:
                cls = obj["classTitle"]
                if cls not in classes:
                    classes[cls] = len(classes)
    return classes

def find_image(img_dir, ann_file):
    # REMOVE ".json" only, keep full image name intact
    img_name = ann_file.replace(".json", "")
    return os.path.join(img_dir, img_name)

def convert(classes):
    total = 0

    for split in ["train", "test"]:
        img_dir = f"{SRC}/{split}/img"
        ann_dir = f"{SRC}/{split}/ann"

        for file in os.listdir(ann_dir):
            ann_path = os.path.join(ann_dir, file)
            data = json.load(open(ann_path))

            img_path = find_image(img_dir, file)

            if not os.path.exists(img_path):
                print("❌ Missing image:", img_path)
                continue

            # copy image
            shutil.copy(img_path, f"{DEST}/{split}/images/")
            total += 1

            img_w = data["size"]["width"]
            img_h = data["size"]["height"]

            label_path = f"{DEST}/{split}/labels/{file.replace('.json','.txt')}"
            with open(label_path, "w") as f:

                for obj in data["objects"]:
                    cls_id = classes[obj["classTitle"]]

                    pts = obj["points"]["exterior"]
                    xs = [p[0] for p in pts]
                    ys = [p[1] for p in pts]

                    xmin, xmax = min(xs), max(xs)
                    ymin, ymax = min(ys), max(ys)

                    x = ((xmin + xmax) / 2) / img_w
                    y = ((ymin + ymax) / 2) / img_h
                    w = (xmax - xmin) / img_w
                    h = (ymax - ymin) / img_h

                    f.write(f"{cls_id} {x} {y} {w} {h}\n")

    print("TOTAL IMAGES COPIED:", total)

def save_yaml(classes):
    with open(f"{DEST}/data.yaml", "w") as f:
        f.write("train: train/images\n")
        f.write("val: test/images\n\n")
        f.write(f"nc: {len(classes)}\n")
        f.write(f"names: {list(classes.keys())}\n")

create_dirs()
classes = get_classes()
convert(classes)
save_yaml(classes)

print("DONE")