import pytest
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from api.models import Booking, Review, Service
from api.serializers import BookingSerializer, ReviewSerializer, ServiceSerializer


@pytest.mark.django_db
def test_service_model_and_serializer():
    service = Service.objects.create(name="Маникюр", price="9000 ₸")
    assert str(service) == "Маникюр"
    serializer = ServiceSerializer(service)
    assert serializer.data["name"] == "Маникюр"
    assert serializer.data["price"] == "9000 ₸"


@pytest.mark.django_db
def test_booking_serializer_prevents_double_booking():
    Booking.objects.create(
        service=1,
        master=2,
        date="2026-06-01",
        time="10:00",
        client_name="Айгерим",
        phone="+77001234567",
    )
    duplicate = BookingSerializer(
        data={
            "service": 1,
            "master": 2,
            "date": "2026-06-01",
            "time": "10:00",
            "client_name": "Мадина",
        }
    )
    assert not duplicate.is_valid()
    assert "non_field_errors" in duplicate.errors


@pytest.mark.django_db
def test_review_serializer_validates_rating_range():
    invalid_low = ReviewSerializer(data={"client_name": "Алия", "rating": 0, "comment": "Плохо"})
    invalid_high = ReviewSerializer(data={"client_name": "Алия", "rating": 6, "comment": "Супер"})
    valid = ReviewSerializer(data={"client_name": "Алия", "rating": 5, "comment": "Отлично!"})

    assert not invalid_low.is_valid()
    assert "rating" in invalid_low.errors
    assert not invalid_high.is_valid()
    assert "rating" in invalid_high.errors
    assert valid.is_valid(), valid.errors


@pytest.mark.django_db
def test_booking_and_review_str_representations():
    booking = Booking.objects.create(
        service=1,
        master=1,
        date="2026-06-02",
        time="12:00",
        client_name="Дана",
    )
    review = Review.objects.create(client_name="Дана", rating=5, comment="Спасибо")
    assert str(booking) == "Дана"
    assert str(review) == "Дана - 5"


@pytest.mark.integration
@pytest.mark.django_db
def test_health_endpoint_returns_ok():
    client = APIClient()
    response = client.get(reverse("health"))
    assert response.status_code == status.HTTP_200_OK
    assert response.json() == {"status": "ok", "database": "ok"}


@pytest.mark.integration
@pytest.mark.django_db
def test_bookings_api_create_list_and_conflict():
    client = APIClient()
    payload = {
        "service": 4,
        "master": 3,
        "date": "2026-06-10",
        "time": "14:00",
        "client_name": "Асель",
        "phone": "+77019998877",
    }
    create_resp = client.post("/api/bookings/", payload, format="json")
    assert create_resp.status_code == status.HTTP_200_OK
    assert create_resp.json()["client_name"] == "Асель"

    list_resp = client.get("/api/bookings/")
    assert list_resp.status_code == status.HTTP_200_OK
    assert len(list_resp.json()) == 1

    conflict_resp = client.post("/api/bookings/", payload, format="json")
    assert conflict_resp.status_code == status.HTTP_400_BAD_REQUEST


@pytest.mark.integration
@pytest.mark.django_db
def test_reviews_and_services_api_crud():
    client = APIClient()
    service_resp = client.post(
        "/api/services/",
        {"name": "Укладка", "price": "8000 ₸"},
        format="json",
    )
    assert service_resp.status_code == status.HTTP_201_CREATED

    review_resp = client.post(
        "/api/reviews/",
        {"client_name": "Камила", "rating": 5, "comment": "Очень понравилось"},
        format="json",
    )
    assert review_resp.status_code == status.HTTP_201_CREATED

    list_reviews = client.get("/api/reviews/")
    assert list_reviews.status_code == status.HTTP_200_OK
    assert len(list_reviews.json()) == 1
