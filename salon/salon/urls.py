from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from api.views import BookingViewSet, ReviewViewSet, ServiceViewSet, health_check

router = DefaultRouter()
router.register(r'services', ServiceViewSet)
router.register(r'bookings', BookingViewSet)
router.register(r'reviews', ReviewViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('api/health/', health_check, name='api-health'),
    path('health/', health_check, name='health'),
]
