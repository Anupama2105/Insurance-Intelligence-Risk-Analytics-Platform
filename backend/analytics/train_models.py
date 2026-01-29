import pandas as pd
import numpy as np
from xgboost import XGBRegressor
import joblib
import os

def train_risk_model():
    # Simulate some data for training
    # age, medical_history_score (0-1), location_risk_index (0-1), coverage_type_encoded
    data = {
        'age': np.random.randint(18, 80, 1000),
        'medical_history_score': np.random.rand(1000),
        'location_risk_index': np.random.rand(1000),
        'coverage_type_encoded': np.random.randint(0, 3, 1000)
    }
    df = pd.DataFrame(data)
    
    # Target: Risk Index (0.0 to 1.0)
    # Simple logic: higher age + higher medical score + higher location risk = higher risk index
    df['risk_index'] = (df['age'] / 80 * 0.4 + 
                        df['medical_history_score'] * 0.4 + 
                        df['location_risk_index'] * 0.2)
    df['risk_index'] = df['risk_index'].clip(0, 1)

    X = df.drop('risk_index', axis=1)
    y = df['risk_index']

    model = XGBRegressor(n_estimators=100, learning_rate=0.1, max_depth=5)
    model.fit(X, y)

    # Ensure directory exists
    model_dir = 'models'
    if not os.path.exists(model_dir):
        os.makedirs(model_dir)

    joblib.dump(model, os.path.join(model_dir, 'risk_model.joblib'))
    print("Risk model trained and saved to models/risk_model.joblib")

if __name__ == "__main__":
    train_risk_model()
