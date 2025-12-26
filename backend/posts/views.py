from rest_framework import generics, permissions
from .models import Post, Like, Comment
from .serializers import PostSerializer
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import PostSerializer, CommentSerializer
from django.db.models import Count, Q
class PostListCreateView(generics.ListCreateAPIView):
    queryset = Post.objects.all().order_by('-created_at')
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

class LikePostView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        try:
            post = Post.objects.get(pk=pk)
            value = bool(request.data.get('value'))

            print('received value:', request.data.get('value'))
            print('parsed value:', value)
            print('user:', request.user)

            like, created = Like.objects.get_or_create(
                user=request.user, post=post,
                defaults={'value': value}
            )
            if not created:
                like.value = value
                like.save()
                print('обновлено на:', like.value)

            likes_cnt = post.likes.filter(value=True).count()
            dislikes_cnt = post.likes.filter(value=False).count()

            return Response({
                'status': 'ok',
                'likes_count': likes_cnt,
                'dislikes_count': dislikes_cnt,
                'my_vote': value
            })
        except Exception as e:
            return Response({'error': str(e)}, status=500)

class CommentPostView(generics.CreateAPIView):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        post = Post.objects.get(pk=self.kwargs['pk'])
        serializer.save(user=self.request.user, post=post)
# Create your views here.
