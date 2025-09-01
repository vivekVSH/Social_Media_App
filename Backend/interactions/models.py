from django.db import models
from django.conf import settings
from posts.models import Post
from django.contrib.auth.models import User

User = settings.AUTH_USER_MODEL


class Like(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="likes")
    post = models.ForeignKey(Post, related_name='interactions_likes', on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'post')

    def __str__(self):
        return f"{self.user} liked Post {self.post.id}"


class Comment(models.Model):
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name="comments")
    post = models.ForeignKey(Post, related_name='interactions_comments', on_delete=models.CASCADE)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Comment by {self.author} on Post {self.post.id}"
    

class Follow(models.Model):
    follower = models.ForeignKey(User, related_name='interactions_following', on_delete=models.CASCADE)
    following = models.ForeignKey(User, related_name='interactions_followers', on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.follower} follows {self.following}"
