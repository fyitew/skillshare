from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.utils import timezone
from datetime import timedelta

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(min_length=4, write_only=True)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password')

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)

class UserSerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()
    is_online = serializers.SerializerMethodField()
    total_likes = serializers.SerializerMethodField()
    total_dislikes = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = (
            'id', 'username', 'email', 'avatar_url',
            'is_online', 'last_seen', 'post_count',
            'total_likes', 'total_dislikes', 'is_staff'
        )

    def get_post_count(self, obj):
        return obj.posts.count()

    def get_is_online(self, obj):
        return timezone.now() - obj.last_seen < timedelta(minutes=5)

    def get_total_likes(self, obj):
        from posts.models import Like
        return Like.objects.filter(user=obj, value=True).count()

    def get_total_dislikes(self, obj):
        from posts.models import Like
        return Like.objects.filter(user=obj, value=False).count()