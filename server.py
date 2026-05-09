from flask import Flask ,request,jsonify
from flask_cors import CORS
import pickle
import pandas as pd
import numpy as np
app = Flask(__name__)
CORS(app)

with open('house_model.pkl', 'rb') as f:
    model = pickle.load(f)
@app.route("/predict", methods=['POST'])
def predict():
    try:
        data = request.json
        sqft = float(data['sqft'])
        bedrooms = float(data['bedrooms'])
        features = pd.DataFrame([[sqft, bedrooms]], columns=['sqft', 'bedrooms'])
        prediction = model.predict(features)
        print(f"Predicted Price: {float(prediction[0])}")
        return {"predicted_price": float(prediction[0])}
    except (KeyError, ValueError) as e:
        return {"error": str(e)}, 400
if __name__ == "__main__":
    app.run(debug=True)