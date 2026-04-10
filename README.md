# ♻️ Waste Classifier Web — Tri de Déchets par IA

## 📁 Structure du projet

```
waste-classifier-web/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── model/
│       └── model_tri_dechets.h5   ← ⚠️ AJOUTE TON MODÈLE ICI
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.js
    │   └── components/
    │       ├── DropZone.jsx
    │       └── Result.jsx
    └── package.json
```

---

## 🚀 Lancer le projet

### Étape 1 — Ajouter le modèle
Copie ton fichier `model_tri_dechets.h5` dans le dossier :
```
backend/model/model_tri_dechets.h5
```

### Étape 2 — Lancer le Backend
```bash
cd backend
py -3.13 -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
✅ API disponible sur : http://localhost:5000

### Étape 3 — Lancer le Frontend
```bash
cd frontend
npm install
npm start
```
✅ App disponible sur : http://localhost:3000

---

## 🧠 Comment ça marche
1. Upload une photo de déchet (drag & drop ou bouton)
2. Clique sur "Analyser le déchet"
3. Le modèle IA identifie le type
4. L'app affiche la poubelle correspondante
