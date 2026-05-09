import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
import pickle


#load the dataset
data = {
    'sqft': [1500, 2000, 2500, 3000, 3500],
    'bedrooms': [3, 4, 4, 5, 5],
    'bathrooms': [2, 3, 3, 4, 4],
    'price': [300000, 400000, 500000, 600000, 700000]
}
df = pd.DataFrame(data)

X = df[['sqft', 'bedrooms']]
y = df['price']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)   

model = LinearRegression()
model.fit(X_train, y_train)

with open('house_model.pkl','wb') as f:
    pickle.dump(model,f)

