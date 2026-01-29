from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=50, default='Agent') # Admin, Actuary, Agent

    def __str__(self):
        return f"{self.user.username} - {self.role}"

class Policy(models.Model):
    # ID is automatic
    policy_number = models.CharField(max_length=50, unique=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='policies')
    premium = models.DecimalField(max_digits=10, decimal_places=2)
    coverage_limit = models.DecimalField(max_digits=15, decimal_places=2)
    issue_date = models.DateField(auto_now_add=True)
    expiry_date = models.DateField()
    status = models.CharField(max_length=20, default='Active')

    def __str__(self):
        return self.policy_number

class Claim(models.Model):
    # ID is automatic
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
        ('Flagged', 'Flagged'),
    ]
    
    claim_number = models.CharField(max_length=50, unique=True)
    policy = models.ForeignKey(Policy, on_delete=models.CASCADE, related_name='claims')
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    incident_date = models.DateField()
    submission_date = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    fraud_score = models.FloatField(null=True, blank=True)
    description = models.TextField()

    def save(self, *args, **kwargs):
        from .services import MLService
        if not self.fraud_score:
            # For simplicity, using a static average or calculating from existing claims
            avg_amount = 5000.0 
            self.fraud_score = MLService.detect_fraud(
                float(self.amount), 
                avg_amount, 
                self.incident_date, 
                self.submission_date if self.submission_date else models.DateTimeField(auto_now_add=True).get_default() # Handle new instance
            )
            if self.fraud_score > 0.7:
                self.status = 'Flagged'
        super().save(*args, **kwargs)

    def __str__(self):
        return self.claim_number

class RiskAssessment(models.Model):
    age = models.IntegerField()
    medical_history_score = models.FloatField() # Scaled 0.0 to 1.0
    location_risk_index = models.FloatField()
    coverage_type = models.CharField(max_length=50)
    calculated_risk_index = models.FloatField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Assessment {self.id} - Score: {self.calculated_risk_index}"
