import pandas as pd
import random
import joblib
from django.conf import settings

class MLService:
    _risk_model = None

    @classmethod
    def get_risk_model(cls):
        if cls._risk_model is None:
            model_path = os.path.join(settings.BASE_DIR, 'models', 'risk_model.joblib')
            if os.path.exists(model_path):
                cls._risk_model = joblib.load(model_path)
            else:
                raise FileNotFoundError(f"Model file not found at {model_path}")
        return cls._risk_model

    @classmethod
    def predict_risk(cls, age, medical_score, location_risk, coverage_type):
        model = cls.get_risk_model()
        
        # Mapping coverage type to encoded values (matching training data)
        coverage_map = {'Basic': 0, 'Standard': 1, 'Premium': 2}
        coverage_encoded = coverage_map.get(coverage_type, 0)

        input_data = pd.DataFrame([{
            'age': age,
            'medical_history_score': medical_score,
            'location_risk_index': location_risk,
            'coverage_type_encoded': coverage_encoded
        }])

        prediction = model.predict(input_data)
        return float(prediction[0])

    @classmethod
    def detect_fraud(cls, amount, policy_avg_amount, incident_date, submission_date):
        # Simple rule-based heuristics for demo fraud detection
        # 1. Unusual amount (> 3x average)
        # 2. Short submission time (same day)
        # 3. High amount absolute
        
        fraud_score = 0.0
        
        if amount > policy_avg_amount * 3:
            fraud_score += 0.4
        
        if (pd.to_datetime(submission_date) - pd.to_datetime(incident_date)).days < 2:
            fraud_score += 0.3
            
        if amount > 50000:
            fraud_score += 0.2
            
        # Add some randomness
        fraud_score += random.random() * 0.1
        
        return min(float(fraud_score), 1.0)
