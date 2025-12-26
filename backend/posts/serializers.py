from rest_framework import serializers
from .models import Post, Like, Comment
from users.serializers import UserSerializer

class CommentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Comment
        fields = ['id', 'user', 'text', 'created_at']

class PostSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    likes_count = serializers.SerializerMethodField()
    dislikes_count = serializers.SerializerMethodField()
    comments = CommentSerializer(many=True, read_only=True)
    likes = serializers.SerializerMethodField()  # ← новое

    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'image', 'author', 'created_at',
                  'likes_count', 'dislikes_count', 'comments', 'likes']

    def get_likes_count(self, obj):
        return obj.likes.filter(value=True).count()

    def get_dislikes_count(self, obj):
        return obj.likes.filter(value=False).count()

    def get_likes(self, obj):
      request = self.context.get('request')
      if request and request.user.is_authenticated:
        like = obj.likes.filter(user=request.user).first()
        return [{'value': like.value, 'is_mine': True}] if like else []
      return []