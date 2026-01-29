from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('UNDERWRITER', 'Underwriter'),
        ('INVESTIGATOR', 'Claims Investigator'),
        ('DATA_SCIENTIST', 'Data Scientist'),
        ('ADMIN', 'Admin'),
    )
    role = models.CharField(max_length=30, choices=ROLE_CHOICES)
