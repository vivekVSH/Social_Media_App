from django.urls import path
from .views import PostListCreateView, LikePostView, CommentCreateView

urlpatterns = [
    path("", PostListCreateView.as_view(), name="posts"),
    path("<int:pk>/like/", LikePostView.as_view(), name="like-post"),
    path("<int:pk>/comment/", CommentCreateView.as_view(), name="comment-post"),
]
