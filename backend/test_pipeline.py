import requests
import cv2
import numpy as np
import json

# Create dummy images with solid colors to trigger segmentation
# plant image for yolo
img_plant = np.zeros((512, 512, 3), dtype=np.uint8)
cv2.rectangle(img_plant, (100, 100), (200, 200), (94, 197, 34), -1) # green box
cv2.imwrite('plant.png', img_plant)

# branch image for segmentation
img_branch = np.zeros((512, 512, 3), dtype=np.uint8)
# leaf color from config: (34, 197, 94) in RGB -> (94, 197, 34) in BGR
cv2.circle(img_branch, (150, 150), 40, (94, 197, 34), -1)
# boll color: (245, 245, 240) in RGB -> (240, 245, 245) in BGR
cv2.circle(img_branch, (300, 300), 40, (240, 245, 245), -1)
# pest color: (239, 68, 68) in RGB -> (68, 68, 239) in BGR
cv2.circle(img_branch, (400, 400), 20, (68, 68, 239), -1)
cv2.imwrite('branch.png', img_branch)

files = {
    'plant_image': open('plant.png', 'rb'),
    'branch_image': open('branch.png', 'rb')
}

print("Sending request to /api/analyze/pipeline")
try:
    response = requests.post('http://localhost:8000/api/analyze/pipeline', files=files)
    print("Status Code:", response.status_code)
    try:
        data = response.json()
        print("YOLO objects:", data['yolo']['bollCount'])
        print("Seg objects:", len(data['segmentation']['objects']))
        print("Classifications:", len(data['classifications']))
        if len(data['classifications']) > 0:
            for cls in data['classifications']:
                print(f"Object {cls['objectId']} ({cls['type']}): {cls['prediction']} ({cls['confidence']})")
    except Exception as e:
        print("Response Text:", response.text)
except Exception as e:
    print("Request failed:", e)
