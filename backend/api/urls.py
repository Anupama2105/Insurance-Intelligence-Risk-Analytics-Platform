from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PolicyViewSet, ClaimViewSet, RiskAssessmentViewSet

router = DefaultRouter()
router.register(r'policies', PolicyViewSet)
router.register(r'claims', ClaimViewSet)
router.register(r'risk-assessments', RiskAssessmentViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
