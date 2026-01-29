from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from analytics.models import Policy, Claim, RiskAssessment
from .serializers import PolicySerializer, ClaimSerializer, RiskAssessmentSerializer
from analytics.services import MLService

class PolicyViewSet(viewsets.ModelViewSet):
    queryset = Policy.objects.all()
    serializer_class = PolicySerializer

class ClaimViewSet(viewsets.ModelViewSet):
    queryset = Claim.objects.all()
    serializer_class = ClaimSerializer

class RiskAssessmentViewSet(viewsets.ModelViewSet):
    queryset = RiskAssessment.objects.all()
    serializer_class = RiskAssessmentSerializer

    @action(detail=False, methods=['post'])
    def predict_risk(self, request):
        age = request.data.get('age')
        medical_score = request.data.get('medical_history_score')
        location_risk = request.data.get('location_risk_index')
        coverage_type = request.data.get('coverage_type')

        if None in [age, medical_score, location_risk, coverage_type]:
            return Response({'error': 'Missing required fields'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            risk_index = MLService.predict_risk(
                int(age), 
                float(medical_score), 
                float(location_risk), 
                coverage_type
            )
            
            # Optionally save the assessment
            assessment = RiskAssessment.objects.create(
                age=int(age),
                medical_history_score=float(medical_score),
                location_risk_index=float(location_risk),
                coverage_type=coverage_type,
                calculated_risk_index=risk_index
            )
            
            return Response(RiskAssessmentSerializer(assessment).data)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
