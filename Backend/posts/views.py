from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .models import Post, Like, Comment
from django.shortcuts import get_object_or_404
from .serializers import PostSerializer, LikeSerializer, CommentSerializer
from .utils import upload_post_image

# List & Create Post
class PostListCreateView(generics.ListCreateAPIView):
    queryset = Post.objects.all().order_by("-created_at")
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        image_file = self.request.FILES.get("image")
        image_url = None
        if image_file:
            image_url = upload_post_image(image_file)

        serializer.save(user=self.request.user, image_url=image_url)

# Like a Post
class LikePostView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        post = generics.get_object_or_404(Post, pk=pk)
        like, created = Like.objects.get_or_create(user=request.user, post=post)
        if not created:
            return Response({"detail": "Already liked"}, status=status.HTTP_400_BAD_REQUEST)
        return Response({"detail": "Post liked"}, status=status.HTTP_201_CREATED)

    def delete(self, request, pk):
        post = generics.get_object_or_404(Post, pk=pk)
        try:
            like = Like.objects.get(user=request.user, post=post)
            like.delete()
            return Response({"detail": "Like removed"}, status=status.HTTP_204_NO_CONTENT)
        except Like.DoesNotExist:
            return Response({"detail": "Not liked yet"}, status=status.HTTP_400_BAD_REQUEST)

# Comment on Post
class CommentCreateView(generics.CreateAPIView):
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        post_id = self.kwargs["pk"]
        post = generics.get_object_or_404(Post, pk=post_id)
        serializer.save(user=self.request.user, post=post)
        
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def like_post(request, post_id):
    post = get_object_or_404(Post, id=post_id)
    if request.user in post.likes.all():
        post.likes.remove(request.user)  # unlike
        return Response({"message": "Unliked", "likes": post.total_likes()})
    else:
        post.likes.add(request.user)
        return Response({"message": "Liked", "likes": post.total_likes()})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_comment(request, post_id):
    post = get_object_or_404(Post, id=post_id)
    comment = Comment.objects.create(
        post=post, user=request.user, content=request.data.get("content")
    )
    return Response({
        "id": comment.id,
        "user": comment.user.username,
        "content": comment.content,
        "created_at": comment.created_at
    })
