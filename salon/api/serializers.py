from rest_framework import serializers

from .models import Booking, Review, Service


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = '__all__'


class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = '__all__'

    def validate(self, data):
        master = data.get("master")
        date = data.get("date")
        time = data.get("time")

        exists = Booking.objects.filter(
            master=master,
            date=date,
            time=time
        ).exists()

        if exists:
            raise serializers.ValidationError("Это время уже занято")

        return data


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = '__all__'

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError("Оценка должна быть от 1 до 5")

        return value
