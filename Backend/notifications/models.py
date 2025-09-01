# notifications/models.py
from django.db import models
from django.conf import settings

class Notification(models.Model):
    TYPE_FOLLOW = 'follow'
    TYPE_LIKE = 'like'
    TYPE_COMMENT = 'comment'
    NOTIF_TYPES = [
        (TYPE_FOLLOW, 'follow'),
        (TYPE_LIKE, 'like'),
        (TYPE_COMMENT, 'comment'),
    ]

    recipient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='notifications')
    sender = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='sent_notifications')
    notification_type = models.CharField(max_length=10, choices=NOTIF_TYPES)
    post = models.ForeignKey('posts.Post', null=True, blank=True, on_delete=models.CASCADE)
    message = models.CharField(max_length=200)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'Notification {self.id} to {self.recipient}'
