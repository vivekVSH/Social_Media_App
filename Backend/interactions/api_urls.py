from django.urls import path
from .views import FollowViewSet, CommentDeleteView

follow = FollowViewSet.as_view
comment_delete = CommentDeleteView.as_view

urlpatterns = [
    path('users/<int:pk>/follow/', FollowViewSet.as_view({'post':'follow', 'delete':'unfollow'})),
    path('users/<int:pk>/followers/', FollowViewSet.as_view({'get':'followers'})),
    path('users/<int:pk>/following/', FollowViewSet.as_view({'get':'following'})),
    path('comments/<int:pk>/', CommentDeleteView.as_view({'delete':'destroy'})),
]
