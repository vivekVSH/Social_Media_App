# interactions/views.py
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.contrib.auth import get_user_model

from .models import Follow, Comment
from .serializers import CommentSerializer

User = get_user_model()

class FollowViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=True, methods=['post'])
    def follow(self, request, pk=None):
        target = get_object_or_404(User, pk=pk)
        if target == request.user:
            return Response({'detail': 'Cannot follow yourself'}, status=status.HTTP_400_BAD_REQUEST)
        Follow.objects.get_or_create(follower=request.user, following=target)
        return Response({'detail': 'Now following'})

    @action(detail=True, methods=['delete'])
    def unfollow(self, request, pk=None):
        target = get_object_or_404(User, pk=pk)
        Follow.objects.filter(follower=request.user, following=target).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=['get'])
    def followers(self, request, pk=None):
        target = get_object_or_404(User, pk=pk)
        followers = target.followers_set.select_related('follower').all()
        data = [{'id': f.follower.id, 'username': f.follower.username} for f in followers]
        return Response({'count': len(data), 'followers': data})

    @action(detail=True, methods=['get'])
    def following(self, request, pk=None):
        target = get_object_or_404(User, pk=pk)
        following = target.following_set.select_related('following').all()
        data = [{'id': f.following.id, 'username': f.following.username} for f in following]
        return Response({'count': len(data), 'following': data})

class CommentDeleteView(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def destroy(self, request, pk=None):
        comment = get_object_or_404(Comment, pk=pk)
        if comment.author != request.user and not request.user.is_staff:
            return Response(status=status.HTTP_403_FORBIDDEN)
        comment.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
