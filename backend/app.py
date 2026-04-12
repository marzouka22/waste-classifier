from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
from io import BytesIO
import numpy as np
import os

app = Flask(__name__)

# ✅ CORS pour GCP
CORS(app)

# ✅ Charger le modèle .h5
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model", "model_tri_dechets.h5")
model = load_model(MODEL_PATH)

class_names = ['cardboard', 'glass', 'metal', 'paper', 'plastic', 'trash']

poubelles = {
    'cardboard': {'label': 'Poubelle Jaune', 'color': '#F1C40F', 'emoji': '🟡', 'tip': 'Aplatir les boîtes avant de les jeter'},
    'glass':     {'label': 'Poubelle Verte', 'color': '#27AE60', 'emoji': '🟢', 'tip': 'Rincer les bouteilles avant le tri'},
    'metal':     {'label': 'Poubelle Jaune', 'color': '#F1C40F', 'emoji': '🟡', 'tip': 'Les canettes sont 100% recyclables'},
    'paper':     {'label': 'Poubelle Bleue', 'color': '#2980B9', 'emoji': '🔵', 'tip': 'Ne pas recycler le papier mouillé'},
    'plastic':   {'label': 'Poubelle Jaune', 'color': '#F1C40F', 'emoji': '🟡', 'tip': 'Vider et écraser les bouteilles'},
    'trash':     {'label': 'Poubelle Noire', 'color': '#2C3E50', 'emoji': '⚫', 'tip': 'Ce déchet ne se recycle pas'},
}

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'Aucune image reçue'}), 400

    file = request.files['image']
    img_bytes = BytesIO(file.read())
    img = image.load_img(img_bytes, target_size=(224, 224))
    img_array = image.img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    pred = model.predict(img_array)
    class_idx = np.argmax(pred)
    class_name = class_names[class_idx]
    confidence = float(pred[0][class_idx]) * 100

    top3_idx = np.argsort(pred[0])[::-1][:3]
    top3 = [
        {'class': class_names[i], 'confidence': round(float(pred[0][i]) * 100, 1)}
        for i in top3_idx
    ]

    return jsonify({
        'class': class_name,
        'confidence': round(confidence, 1),
        'poubelle': poubelles[class_name],
        'top3': top3
    })

@app.route('/', methods=['GET'])
def home():
    return jsonify({'message': '✅ API Tri Déchets fonctionne !'})

if __name__ == '__main__':
    # ✅ Port dynamique pour GCP VM
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=False, host='0.0.0.0', port=port)