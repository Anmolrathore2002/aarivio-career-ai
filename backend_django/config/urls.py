from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import (
TokenObtainPairView,
TokenRefreshView,
)



urlpatterns = [
 path('admin/', admin.site.urls),
 path('api/', include('users.urls')),
 path('api/login/', TokenObtainPairView.as_view()),
 path('api/token/refresh/', TokenRefreshView.as_view()),
 path('api/resume/',include('resumes.urls')),
 path('api/roadmap/',include('roadmap.urls')),
 path('api/jobs/',include('jobs.urls')),
 path('api/mentor/',include('mentor.urls')),
 path('api/interview/', include('interviews.urls')),
]

if settings.DEBUG:
    urlpatterns += static(
       settings.MEDIA_URL,
       document_root=settings.MEDIA_ROOT
    )