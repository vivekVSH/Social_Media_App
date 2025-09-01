from django.urls import path
from .views import RegisterView, LoginView, MeView , FollowUserView, FollowersListView, FollowingListView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("me/", MeView.as_view(), name="me"),
    path("<int:user_id>/follow/", FollowUserView.as_view(), name="follow-user"),
    path("<int:user_id>/followers/", FollowersListView.as_view(), name="user-followers"),
    path("<int:user_id>/following/", FollowingListView.as_view(), name="user-following"),
]
