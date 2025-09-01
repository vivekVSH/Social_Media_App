from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from .models import Follow
from .serializers import FollowSerializer
from .serializers import RegisterSerializer, LoginSerializer, UserSerializer
from django.shortcuts import get_object_or_404
from rest_framework import permissions
import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .supabase_client import supabase


User = get_user_model()

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer

class LoginView(APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        tokens = serializer.save()
        return Response(tokens, status=status.HTTP_200_OK)

class MeView(APIView):
    def get(self, request):
        user = request.user
        serializer = UserSerializer(user)
        return Response(serializer.data)


class FollowUserView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, user_id):
        user_to_follow = get_object_or_404(User, id=user_id)
        if user_to_follow == request.user:
            return Response({"detail": "You cannot follow yourself"}, status=status.HTTP_400_BAD_REQUEST)

        _, created = Follow.objects.get_or_create(
            follower=request.user,
            following=user_to_follow
        )

        if not created:
            return Response({"detail": "Already following"}, status=status.HTTP_400_BAD_REQUEST)

        return Response({"detail": f"You are now following {user_to_follow.username}"}, status=status.HTTP_201_CREATED)

    def delete(self, request, user_id):
        user_to_unfollow = get_object_or_404(User, id=user_id)
        try:
            follow = Follow.objects.get(follower=request.user, following=user_to_unfollow)
            follow.delete()
            return Response({"detail": f"You unfollowed {user_to_unfollow.username}"}, status=status.HTTP_204_NO_CONTENT)
        except Follow.DoesNotExist:
            return Response({"detail": "You are not following this user"}, status=status.HTTP_400_BAD_REQUEST)

# List followers of a user
class FollowersListView(generics.ListAPIView):
    serializer_class = FollowSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Follow.objects.filter(following_id=self.kwargs["user_id"])


# List users someone is following
class FollowingListView(generics.ListAPIView):
    serializer_class = FollowSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Follow.objects.filter(follower_id=self.kwargs["user_id"])
    
@csrf_exempt
def register(request):
    if request.method == "POST":
        body = json.loads(request.body)
        username = body.get("username")
        email = body.get("email")
        password = body.get("password")  # hash in frontend or here

        response = supabase.table("users").insert({
            "username": username,
            "email": email,
            "password_hash": password
        }).execute()

        if response.data:
            return JsonResponse({"success": True, "user": response.data[0]})
        return JsonResponse({"success": False, "error": response.error.message}, status=400)


@csrf_exempt
def login(request):
    if request.method == "POST":
        body = json.loads(request.body)
        email = body.get("email")
        password = body.get("password")

        response = supabase.table("users").select("id, username").eq("email", email).eq("password_hash", password).execute()

        if response.data:
            return JsonResponse({"success": True, "user": response.data[0]})
        return JsonResponse({"success": False, "error": "Invalid credentials"}, status=401)
