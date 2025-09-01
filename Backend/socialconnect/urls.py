from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import HttpResponse
from . import views

def home(request):
    return HttpResponse("SocialConnect API")

urlpatterns = [
    path('', home),
    path('admin/', admin.site.urls),
    path('api/accounts/', include('accounts.urls')),  
    path('api/', include('posts.api_urls')),
    path('api/', include('interactions.api_urls')),
    path('api/', include('notifications.api_urls')),
    path("api/posts/", include("posts.api_urls")),
    path("posts/<int:post_id>/like/", views.like_post, name="like_post"),
    path("posts/<int:post_id>/comment/", views.add_comment, name="add_comment"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
