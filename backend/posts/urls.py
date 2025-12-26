from django.urls import path
from .views import PostListCreateView, LikePostView, CommentPostView

urlpatterns = [
    path('', PostListCreateView.as_view(), name='posts'),
    path('<int:pk>/like/', LikePostView.as_view(), name='like-post'),
    path('<int:pk>/comment/', CommentPostView.as_view(), name='comment-post'),
]