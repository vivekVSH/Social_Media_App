# interactions/serializers.py
from rest_framework import serializers
from .models import Comment

class CommentSerializer(serializers.ModelSerializer):
    author_username = serializers.CharField(source='author.username', read_only=True)

    class Meta:
        model = Comment
        fields = ('id','content','author','author_username','post','created_at','is_active')
        read_only_fields = ('author','post','created_at')
