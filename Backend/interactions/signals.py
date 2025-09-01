# interactions/signals.py
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.db.models import F

from .models import Follow, Like, Comment
from notifications.models import Notification

@receiver(post_save, sender=Follow)
def create_follow_notification(sender, instance, created, **kwargs):
    if created:
        Notification.objects.create(
            recipient=instance.following,
            sender=instance.follower,
            notification_type='follow',
            message=f'{instance.follower.username} started following you'
        )

@receiver(post_save, sender=Like)
def like_created(sender, instance, created, **kwargs):
    if created:
        # increment like_count using F() to avoid race
        instance.post.__class__.objects.filter(pk=instance.post_id).update(like_count=F('like_count') + 1)
        Notification.objects.create(
            recipient=instance.post.author,
            sender=instance.user,
            notification_type='like',
            post=instance.post,
            message=f'{instance.user.username} liked your post'
        )

@receiver(post_delete, sender=Like)
def like_deleted(sender, instance, **kwargs):
    instance.post.__class__.objects.filter(pk=instance.post_id).update(like_count=F('like_count') - 1)

@receiver(post_save, sender=Comment)
def comment_created(sender, instance, created, **kwargs):
    if created:
        instance.post.__class__.objects.filter(pk=instance.post_id).update(comment_count=F('comment_count') + 1)
        Notification.objects.create(
            recipient=instance.post.author,
            sender=instance.author,
            notification_type='comment',
            post=instance.post,
            message=f'{instance.author.username} commented on your post'
        )

@receiver(post_delete, sender=Comment)
def comment_deleted(sender, instance, **kwargs):
    instance.post.__class__.objects.filter(pk=instance.post_id).update(comment_count=F('comment_count') - 1)
