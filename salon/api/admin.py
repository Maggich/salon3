from django.contrib import admin

from .models import Booking, Review, Service

admin.site.register(Service)
admin.site.register(Booking)
admin.site.register(Review)
