from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    avatar_url = models.URLField(blank=True, null=True)
    is_online = models.BooleanField(default=False)
    last_seen = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.username    
# Create your models here.
