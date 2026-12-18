from django.db import models


class Service(models.Model):
    name = models.CharField(max_length=100)
    price = models.CharField(max_length=50)

    def __str__(self):
        return self.name


class Booking(models.Model):
    service = models.IntegerField()
    master = models.IntegerField()
    date = models.CharField(max_length=50)
    time = models.CharField(max_length=50)
    client_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=50, blank=True, default="")

    class Meta:
        unique_together = ("master", "date", "time")

    def __str__(self):
        return self.client_name


class Review(models.Model):
    client_name = models.CharField(max_length=100, blank=True, default="Клиент")
    rating = models.IntegerField()
    comment = models.TextField(blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.client_name} - {self.rating}"
