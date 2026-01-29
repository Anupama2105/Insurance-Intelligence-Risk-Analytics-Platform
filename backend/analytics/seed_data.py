import os
import django
import random
from datetime import datetime, timedelta

import sys
from datetime import datetime, timedelta

# Setup Django environment
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(BASE_DIR)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from django.contrib.auth.models import User
from analytics.models import Policy, Claim, RiskAssessment, Profile

def seed_data():
    print("Seeding database with professional sample data...")
    
    # Create specific user for login exploration
    if not User.objects.filter(username='actuary_user').exists():
        user = User.objects.create_user('actuary_user', 'user@insurisk.ai', 'faith')
        user.profile.role = 'Actuary'
        user.profile.save()
        print("- Created login: actuary_user / faith")

    # Create an admin/staff user if not exists
    if not User.objects.filter(username='admin').exists():
        admin = User.objects.create_superuser('admin', 'admin@insurisk.ai', 'faith')
        admin.profile.role = 'Admin'
        admin.profile.save()
        print("- Created superuser: admin / faith")
    
    user = User.objects.first()

    # Seed Policies
    policy_prefixes = ['POL-A', 'POL-B', 'POL-C']
    for i in range(20):
        policy_num = f"{random.choice(policy_prefixes)}{1000 + i}"
        if not Policy.objects.filter(policy_number=policy_num).exists():
            Policy.objects.create(
                policy_number=policy_num,
                user=user,
                premium=random.uniform(500, 5000),
                coverage_limit=random.uniform(50000, 500000),
                expiry_date=datetime.now().date() + timedelta(days=365),
                status=random.choice(['Active', 'Active', 'Active', 'Pending Review'])
            )
    print(f"- Seeded {Policy.objects.count()} policies")

    # Seed Claims
    policies = Policy.objects.all()
    statuses = ['Pending', 'Approved', 'Rejected', 'Flagged']
    for i in range(30):
        claim_num = f"CLM-{2000 + i}"
        if not Claim.objects.filter(claim_number=claim_num).exists():
            policy = random.choice(policies)
            amount = random.uniform(1000, 80000)
            incident_date = datetime.now().date() - timedelta(days=random.randint(1, 90))
            
            Claim.objects.create(
                claim_number=claim_num,
                policy=policy,
                amount=amount,
                incident_date=incident_date,
                description=f"Auto-generated claim for {policy.policy_number}. Incident occurred on {incident_date}."
            )
    print(f"- Seeded {Claim.objects.count()} claims (Fraud scores automatically calculated)")

    # Seed Risk Assessments
    coverages = ['Basic', 'Standard', 'Premium']
    for i in range(15):
        RiskAssessment.objects.create(
            age=random.randint(22, 75),
            medical_history_score=random.uniform(0.1, 0.9),
            location_risk_index=random.uniform(0.1, 0.9),
            coverage_type=random.choice(coverages),
            calculated_risk_index=random.uniform(0.1, 0.8)
        )
    print(f"- Seeded {RiskAssessment.objects.count()} risk assessments")

    print("Database seeding complete!")

if __name__ == "__main__":
    seed_data()
