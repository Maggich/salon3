import { useEffect, useMemo, useState } from "react";
import "./App.css";

import madiyar from "./assets/madiyar.jpg";
import emiliya from "./assets/emiliya.jpg";
import halil from "./assets/halil.jpg";
import arys from "./assets/arys.jpg";
import alik from "./assets/alik.jpg";
import maga from "./assets/maga.jpg";
import kar from "./assets/kar.jpg";
import sab from "./assets/sab.jpg";
import aru from "./assets/aru.jpg";
import nails from "./assets/nails.jpg";
import pedic from "./assets/pedic.jpg";
import longnails from "./assets/longnails.jpg";
import lashes from "./assets/lashes.jpg";
import lami from "./assets/lami.jpg";
import brows from "./assets/brows.jpg";
import ukladka from "./assets/ukladka.jpg";
import okras from "./assets/okras.jpg";
import strizhka from "./assets/strizhka.jpg";
import dnev from "./assets/dnev.jpg";
import vecher from "./assets/vecher.jpg";
import wedding from "./assets/wedding.jpg";

import m1 from "./assets/m1.jpg";
import m2 from "./assets/m2.jpg";
import m3 from "./assets/m3.jpg";
import m4 from "./assets/m4.jpg";
import vm from "./assets/vm.jpg";
import vm2 from "./assets/vm2.jpg";
import vm3 from "./assets/vm3.jpg";
import dm from "./assets/dm.jpg";
import dm1 from "./assets/dm1.jpg";
import u from "./assets/u.jpg";
import u2 from "./assets/u2.jpg";
import ok from "./assets/ok.jpg";
import ok2 from "./assets/ok2.jpg";
import l1 from "./assets/l1.jpg";
import l2 from "./assets/l2.jpg";
import lam from "./assets/lam.jpg";
import bro from "./assets/bro.jpg";
import shug from "./assets/shug.jpg";
import uv from "./assets/uv.jpg";
import pil from "./assets/pil.jpg";
import clean from "./assets/clean.jpg";
import lb from "./assets/lb.jpg";

const API_URL =
  process.env.REACT_APP_API_URL ||
  (window.location.port === "3000"
    ? `${window.location.protocol}//${window.location.hostname}:8000/api`
    : "/api");
const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

const categories = [
  {
    title: "Популярные",
    services: [
      { id: 1, name: "Маникюр", price: "9000 ₸", image: nails },
      { id: 4, name: "Женская стрижка", price: "12000 ₸", image: strizhka },
      { id: 9, name: "Наращивание ресниц", price: "15000 ₸", image: lashes },
      { id: 11, name: "Вечерний макияж", price: "15000 ₸", image: vecher },
    ],
  },
  {
    title: "Ногтевой сервис",
    services: [
      { id: 1, name: "Маникюр", price: "9000 ₸", image: nails },
      { id: 2, name: "Наращивание ногтей", price: "14000 ₸", image: longnails },
      { id: 3, name: "Педикюр", price: "11000 ₸", image: pedic },
    ],
  },
  {
    title: "Удаление волос",
    services: [
      {
        id: 13,
        name: "Пакет КОМБО «S» бикини+подмышки+ноги до колен",
        price: "13000 ₸",
        image: shug,
      },
      {
        id: 14,
        name: "Пакет КОМБО «М» бикини+подмышки+ноги до колен+руки до локтя",
        price: "16000 ₸",
        image: shug,
      },
      {
        id: 15,
        name: "Пакет КОМБО « L» бикини+подмышки+ноги полностью+руки полностью",
        price: "20000 ₸",
        image: shug,
      },
    ],
  },
  {
    title: "Макияж",
    services: [
      { id: 10, name: "Дневной макияж", price: "12000 ₸", image: dnev },
      { id: 11, name: "Вечерний макияж", price: "15000 ₸", image: vecher },
      { id: 12, name: "Свадебный макияж", price: "18000 ₸", image: wedding },
    ],
  },
  {
    title: "Косметология",
    services: [
      { id: 19, name: "Чистка лица", price: "18000 ₸", image: clean },
      { id: 20, name: "Увлажняющий уход", price: "15000 ₸", image: uv },
      { id: 21, name: "Пилинг", price: "14000 ₸", image: pil },
    ],
  },
  {
    title: "Брови",
    services: [
      { id: 7, name: "Коррекция бровей", price: "5000 ₸", image: brows },
      { id: 8, name: "Ламинирование бровей", price: "10000 ₸", image: lb },
    ],
  },
  {
    title: "Ресницы",
    services: [
      { id: 9, name: "Наращивание ресниц", price: "15000 ₸", image: lashes },
      { id: 22, name: "Ламинирование ресниц", price: "11000 ₸", image: lami },
    ],
  },
  {
    title: "Парикмахерские услуги",
    services: [
      { id: 4, name: "Женская стрижка", price: "12000 ₸", image: strizhka },
      { id: 6, name: "Окрашивание волос", price: "от 15000 ₸", image: okras },
      { id: 17, name: "Укладка феном", price: "5000 ₸", image: ukladka },
    ],
  },
];

const masters = [
  {
    id: 1,
    name: "Эмилия",
    role: "Топ мастер ногтевого сервиса",
    rating: "9.9",
    photo: emiliya,
    services: [1, 2, 3, 13],
  },
  {
    id: 2,
    name: "Карина",
    role: "Мастер ногтевого сервиса",
    rating: "9.7",
    photo: kar,
    services: [1, 3, 13],
  },
  {
    id: 3,
    name: "Сабина",
    role: "Мастер шугаринга",
    rating: "9.8",
    photo: sab,
    services: [2, 3],
  },
  {
    id: 4,
    name: "Мадияр",
    role: "Визажист-косметолог",
    rating: "9.9",
    photo: madiyar,
    services: [10, 11, 12],
  },
  {
    id: 5,
    name: "Аружан",
    role: "Визажист",
    rating: "9.5",
    photo: aru,
    services: [10, 11],
  },
  {
    id: 6,
    name: "Халиль",
    role: "Бровист",
    rating: "9.7",
    photo: halil,
    services: [7, 8, 16],
  },
  {
    id: 7,
    name: "Алдияр",
    role: "Лашмейкер",
    rating: "9.6",
    photo: alik,
    services: [9, 22],
  },
  {
    id: 8,
    name: "Магамет",
    role: "Колорист",
    rating: "9.5",
    photo: maga,
    services: [6, 19, 20, 21],
  },
  {
    id: 9,
    name: "Арыстанбек",
    role: "Парикмахер-стилист",
    rating: "9.4",
    photo: arys,
    services: [4, 5],
  },
  {
    id: 10,
    name: "Диас",
    role: "Парикмахер",
    rating: "9.3",
    photo: arys,
    services: [4, 14, 15, 17, 18],
  },
];

const allServices = Array.from(
  new Map(
    categories
      .flatMap((category) => category.services)
      .map((service) => [service.id, service]),
  ).values(),
);

const works = [
  { image: m1 },
  { image: m2 },
  { image: m3 },
  { image: m4 },
  { image: vm },
  { image: vm2 },
  { image: vm3 },
  { image: dm },
  { image: dm1 },
  { image: u },
  { image: u2 },
  { image: ok },
  { image: ok2 },
  { image: l1 },
  { image: l2 },
  { image: lam },
  { image: bro },
];

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getReviewDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  });
}

function Stars({ value, onChange, size = "normal" }) {
  return (
    <div className={`stars stars-${size}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={star <= value ? "star active" : "star"}
          onClick={() => onChange && onChange(star)}
          aria-label={`${star} из 5`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [appointments, setAppointments] = useState([
    { id: Date.now(), service: null, master: null, hour: null },
  ]);
  const [activeAppointmentId, setActiveAppointmentId] = useState(null);
  const [openCategory, setOpenCategory] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(null);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewMessage, setReviewMessage] = useState("");
  const [reviewService, setReviewService] = useState("");
  const [reviewMaster, setReviewMaster] = useState("");

  const activeAppointment =
    appointments.find((item) => item.id === activeAppointmentId) ||
    appointments[0];
  const averageRating = useMemo(() => {
    if (reviews.length === 0) return "5.0";
    const total = reviews.reduce(
      (sum, review) => sum + Number(review.rating),
      0,
    );
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const getServiceById = (id) =>
    allServices.find((service) => service.id === id);
  const scrollToSection = (id) =>
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  const loadBookings = () =>
    fetch(`${API_URL}/bookings/`)
      .then((response) => response.json())
      .then((data) => setBookings(data))
      .catch(() => setBookings([]));

  const loadReviews = () =>
    fetch(`${API_URL}/reviews/`)
      .then((response) => response.json())
      .then((data) => setReviews(data))
      .catch(() => setReviews([]));

  useEffect(() => {
    loadBookings();
    loadReviews();
  }, []);

  useEffect(() => {
    if (!activeAppointmentId && appointments.length > 0)
      setActiveAppointmentId(appointments[0].id);
  }, [appointments, activeAppointmentId]);

  const updateAppointment = (id, data) => {
    setAppointments((previous) =>
      previous.map((item) => (item.id === id ? { ...item, ...data } : item)),
    );
  };

  const addAppointment = () => {
    const newAppointment = {
      id: Date.now(),
      service: null,
      master: null,
      hour: null,
    };
    setAppointments((previous) => [...previous, newAppointment]);
    setActiveAppointmentId(newAppointment.id);
    setMessage("");
    setSuccess(null);
    scrollToSection("bookingBox");
  };

  const removeAppointment = (id) => {
    if (appointments.length === 1) return;
    const nextAppointment = appointments.find((item) => item.id !== id);
    setAppointments((previous) => previous.filter((item) => item.id !== id));
    setActiveAppointmentId(nextAppointment?.id || null);
    setMessage("");
    setSuccess(null);
  };

  const chooseService = (serviceId) => {
    const targetId = activeAppointment?.id || appointments[0].id;
    updateAppointment(targetId, {
      service: serviceId,
      master: null,
      hour: null,
    });
    setMessage("");
    setSuccess(null);
    scrollToSection("bookingBox");
  };

  const chooseDate = (selectedDate) => {
    setDate(selectedDate);
    setAppointments((previous) =>
      previous.map((item) => ({ ...item, hour: null })),
    );
    setMessage("");
    setSuccess(null);
  };

  const availableMasters = (currentAppointment) =>
    masters.filter((master) =>
      master.services.includes(currentAppointment.service),
    );

  const isBooked = (masterId, hour) => {
    if (!date || !masterId) return false;
    return bookings.some(
      (booking) =>
        booking.time === `${hour}:00` &&
        booking.date === date &&
        Number(booking.master) === Number(masterId),
    );
  };

  const isUsedByAnotherAppointment = (appointmentId, hour) =>
    appointments.some(
      (item) => item.id !== appointmentId && item.hour === hour,
    );

  const isPast = (hour) => {
    if (!date) return false;
    return (
      new Date(`${date}T${String(hour).padStart(2, "0")}:00:00`) < new Date()
    );
  };

  const book = async () => {
    if (!date) return setMessage("Выберите дату");
    if (
      appointments.some(
        (item) => !item.service || !item.master || item.hour === null,
      )
    )
      return setMessage("Заполните все услуги, мастеров и время");
    if (!name.trim() || !phone.trim())
      return setMessage("Введите имя и номер телефона");
    if (
      new Set(appointments.map((item) => item.hour)).size !==
      appointments.length
    )
      return setMessage(
        "Нельзя выбрать одно и то же время для разных процедур",
      );

    for (const appointment of appointments) {
      if (isBooked(appointment.master, appointment.hour))
        return setMessage("Одно из выбранных времен уже занято");
    }

    for (const appointment of appointments) {
      const response = await fetch(`${API_URL}/bookings/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: appointment.service,
          master: appointment.master,
          date,
          time: `${appointment.hour}:00`,
          client_name: name.trim(),
          phone: phone.trim(),
        }),
      });
      if (!response.ok)
        return setMessage("Одно из выбранных времен уже занято");
    }

    await loadBookings();
    setSuccess({
      date,
      times: appointments.map((item) => `${item.hour}:00`).join(", "),
      client: name.trim(),
      phone: phone.trim(),
      services: appointments
        .map((item) => getServiceById(item.service)?.name)
        .join(", "),
    });
    setMessage("Ваша запись создана");
  };

  const publishReview = async () => {
    setReviewMessage("");

    if (!reviewService || !reviewMaster) {
      return setReviewMessage("Выберите услугу и мастера");
    }

    const response = await fetch(`${API_URL}/reviews/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_name: reviewName.trim() || "Клиент",
        rating: reviewRating,
        comment: reviewComment.trim(),
        service: reviewService,
        master: reviewMaster,
      }),
    });

    if (!response.ok) {
      return setReviewMessage("Не получилось опубликовать отзыв");
    }

    setReviewName("");
    setReviewRating(5);
    setReviewComment("");
    setReviewService("");
    setReviewMaster("");
    setReviewMessage("Отзыв опубликован");

    await loadReviews();
  };

  const canShowClientData = appointments.every(
    (item) => item.service && item.master && item.hour !== null,
  );

  return (
    <div className="page">
      <section className="hero">
        <div className="heroOverlay">
          <div className="topBar">
            <div>
              <div className="logo">Premium Salon Uipakova</div>
              <div className="address">Премиальный салон красоты</div>
            </div>
            <button
              className="onlineBtn"
              onClick={() => scrollToSection("bookingBox")}
            >
              Онлайн запись
            </button>
          </div>
          <div className="heroContent">
            <h1>Откройте новую себя</h1>
            <p>Маникюр, волосы, брови, ресницы, макияж и уходовые процедуры</p>
          </div>
        </div>
      </section>

      <section className="salonHeader">
        <div>
          <h2>Premium Salon Uipakova</h2>
          <p>ул. Выдуманная 11, Атырау</p>
        </div>
        <div className="salonStats">
          <div>
            <strong>{averageRating}</strong>
            <span>рейтинг</span>
          </div>
          <div>
            <strong>{reviews.length}</strong>
            <span>отзывов</span>
          </div>
          <div>
            <strong>10</strong>
            <span>мастеров</span>
          </div>
        </div>
      </section>

      <nav className="siteTabs">
        <button onClick={() => scrollToSection("services")}>Услуги</button>
        <button onClick={() => scrollToSection("masters")}>Мастера</button>
        <button onClick={() => scrollToSection("reviews")}>Отзывы</button>
        <button onClick={() => scrollToSection("works")}>Работы</button>
        <button onClick={() => scrollToSection("about")}>О нас</button>
      </nav>

      <nav className="mobileTabs">
        <button onClick={() => scrollToSection("bookingBox")}>Запись</button>
        <button onClick={() => scrollToSection("services")}>Услуги</button>
        <button onClick={() => scrollToSection("masters")}>Мастера</button>
        <button onClick={() => scrollToSection("reviews")}>Отзывы</button>
      </nav>

      <main className="content">
        <div className="left">
          <section id="services" className="block">
            <div className="sectionHeader">
              <h2>Услуги</h2>
              <span>Откройте раздел и выберите услугу</span>
            </div>

            {categories.map((category) => (
              <div key={category.title} className="category accordionCategory">
                <button
                  className="categoryToggle"
                  onClick={() =>
                    setOpenCategory(
                      openCategory === category.title ? null : category.title,
                    )
                  }
                >
                  <span>{category.title}</span>
                  <em>{openCategory === category.title ? "−" : "+"}</em>
                </button>

                {openCategory === category.title && (
                  <div className="categoryServices">
                    {category.services.map((service) => (
                      <button
                        key={service.id}
                        className={
                          activeAppointment?.service === service.id
                            ? "serviceCard selected"
                            : "serviceCard"
                        }
                        onClick={() => chooseService(service.id)}
                      >
                        <img src={service.image} alt={service.name} />
                        <span className="serviceInfo">
                          <strong>{service.name}</strong>
                          <small>{service.price}</small>
                        </span>
                        <span className="chooseBtn">Выбрать</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>

          <section id="masters" className="block mastersBlock">
            <div className="sectionHeader">
              <h2>Мастера</h2>
              <span>Специалисты салона с рейтингом</span>
            </div>
            <div className="mastersGrid">
              {masters.map((master) => (
                <article className="masterProfile" key={master.id}>
                  <img src={master.photo} alt={master.name} />
                  <div>
                    <strong>{master.name}</strong>
                    <span>{master.role}</span>
                    <em>★ {master.rating}</em>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="reviews" className="block reviewsBlock">
            <div className="sectionHeader">
              <h2>Отзывы</h2>
              <span>{averageRating} из 5 по отзывам клиентов</span>
            </div>
            <div className="reviewForm">
              <div className="reviewFormTop">
                <input
                  placeholder="Ваше имя"
                  value={reviewName}
                  onChange={(event) => setReviewName(event.target.value)}
                />

                <Stars value={reviewRating} onChange={setReviewRating} />
              </div>

              <div className="reviewChooseBlock">
                <span className="reviewMiniTitle">Услуга</span>

                <div className="reviewPills">
                  {allServices.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      className={
                        Number(reviewService) === service.id
                          ? "reviewPill active"
                          : "reviewPill"
                      }
                      onClick={() => {
                        setReviewService(service.id);
                        setReviewMaster("");
                      }}
                    >
                      {service.name}
                    </button>
                  ))}
                </div>
              </div>

              {reviewService && (
                <div className="reviewChooseBlock">
                  <span className="reviewMiniTitle">Мастер</span>

                  <div className="reviewPills">
                    {masters
                      .filter((master) =>
                        master.services.includes(Number(reviewService)),
                      )
                      .map((master) => (
                        <button
                          key={master.id}
                          type="button"
                          className={
                            Number(reviewMaster) === master.id
                              ? "reviewPill active"
                              : "reviewPill"
                          }
                          onClick={() => setReviewMaster(master.id)}
                        >
                          {master.name}
                        </button>
                      ))}
                  </div>
                </div>
              )}
              <textarea
                placeholder="Комментарий можно не писать"
                value={reviewComment}
                onChange={(event) => setReviewComment(event.target.value)}
                rows={4}
              />
              {reviewMessage && (
                <div className="miniMessage">{reviewMessage}</div>
              )}
              <button className="primaryBtn" onClick={publishReview}>
                Опубликовать отзыв
              </button>
            </div>
            <div className="reviewsList">
              {reviews.length === 0 && (
                <div className="emptyText">
                  Пока отзывов нет. Можно оставить первую оценку.
                </div>
              )}
              {reviews.map((review) => (
                <article className="reviewCard" key={review.id}>
                  <div className="reviewCardTop">
                    <div>
                      <strong>{review.client_name || "Клиент"}</strong>
                      <span>{getReviewDate(review.created_at)}</span>
                    </div>
                    <Stars value={Number(review.rating)} size="small" />
                  </div>
                  <div className="reviewInfo">
                    {review.service && (
                      <span>
                        {getServiceById(Number(review.service))?.name}
                      </span>
                    )}

                    {review.master && (
                      <span>
                        •{" "}
                        {
                          masters.find(
                            (master) => master.id === Number(review.master),
                          )?.name
                        }
                      </span>
                    )}
                  </div>

                  {review.comment ? (
                    <p>{review.comment}</p>
                  ) : (
                    <p className="muted">
                      Клиент поставил оценку без комментария.
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section id="works" className="block worksBlock">
            <div className="sectionHeader">
              <h2>Работы</h2>
              <span>Примеры услуг салона</span>
            </div>
            <div className="worksGrid">
              {works.map((work) => (
                <article className="workCard" key={work.title}>
                  <img src={work.image} alt={work.title} />
                  <strong>{work.title}</strong>
                </article>
              ))}
            </div>
          </section>

          <section id="about" className="block aboutFull">
            <div className="sectionHeader">
              <h2>О нас</h2>
              <span>Premium Salon Uipakova</span>
            </div>
            <p>
              Премиальный салон красоты с онлайн-записью, удобным выбором
              мастера и возможностью записаться сразу на несколько услуг.
            </p>
            <p>Instagram: salon_uipakova</p>
            <p>Адрес: ул. Выдуманная 11, Атырау</p>
            <p>Телефон: +7 (705) 122-12-84</p>
          </section>
        </div>

        <aside className="right">
          <section className="aboutBox">
            <h2>О нас</h2>
            <p>Instagram: salon_uipakova</p>
            <p>Адрес: ул. Выдуманная 11</p>
            <p>+7 (705) 122-12-84</p>
          </section>

          <section id="bookingBox" className="bookingBox">
            <h2>Онлайн запись</h2>
            {message && <div className="message">{message}</div>}
            {success && (
              <div className="successBox">
                <strong>Запись создана</strong>
                <span>Дата: {success.date}</span>
                <span>Время: {success.times}</span>
                <span>Клиент: {success.client}</span>
                <span>Телефон: {success.phone}</span>
                <span>Услуги: {success.services}</span>
              </div>
            )}

            <div className="stepTitle">1. Выберите дату</div>
            <div className="calendarGrid">
              {Array.from({ length: 14 }).map((_, index) => {
                const currentDate = new Date();
                currentDate.setDate(currentDate.getDate() + index);
                const formatted = formatLocalDate(currentDate);
                return (
                  <button
                    key={formatted}
                    className={
                      date === formatted ? "dayCard activeDay" : "dayCard"
                    }
                    onClick={() => chooseDate(formatted)}
                  >
                    <span>
                      {currentDate.toLocaleDateString("ru-RU", {
                        weekday: "short",
                      })}
                    </span>
                    <strong>{currentDate.getDate()}</strong>
                  </button>
                );
              })}
            </div>

            <div className="stepTitle">2. Услуги</div>
            <div className="appointmentsList">
              {appointments.map((appointment, index) => {
                const selectedService = getServiceById(appointment.service);
                const selectedMaster = masters.find(
                  (master) => master.id === appointment.master,
                );
                return (
                  <button
                    key={appointment.id}
                    className={
                      activeAppointmentId === appointment.id
                        ? "appointmentCard selected"
                        : "appointmentCard"
                    }
                    onClick={() => setActiveAppointmentId(appointment.id)}
                  >
                    <span className="appointmentHeader">
                      <strong>Услуга {index + 1}</strong>
                      {appointments.length > 1 && (
                        <span
                          className="removeBtn"
                          onClick={(event) => {
                            event.stopPropagation();
                            removeAppointment(appointment.id);
                          }}
                        >
                          Удалить
                        </span>
                      )}
                    </span>
                    <span className="appointmentText">
                      {selectedService
                        ? selectedService.name
                        : "Выберите услугу слева"}
                    </span>
                    {selectedMaster && (
                      <small>Мастер: {selectedMaster.name}</small>
                    )}
                    {appointment.hour !== null && (
                      <small>Время: {appointment.hour}:00</small>
                    )}
                  </button>
                );
              })}
            </div>

            <button className="addServiceBtn" onClick={addAppointment}>
              + Добавить еще услугу
            </button>
            {!activeAppointment?.service && (
              <div className="selectText">Выберите услугу в списке</div>
            )}
            {activeAppointment?.service && !date && (
              <div className="selectText">Сначала выберите дату</div>
            )}

            {activeAppointment?.service && date && (
              <>
                <div className="selectedService">
                  {getServiceById(activeAppointment.service)?.name}
                </div>
                <div className="stepTitle">3. Выберите мастера</div>
                <div className="mastersColumn">
                  {availableMasters(activeAppointment).map((master) => (
                    <button
                      key={master.id}
                      className={
                        activeAppointment.master === master.id
                          ? "masterSelectCard selected"
                          : "masterSelectCard"
                      }
                      onClick={() =>
                        updateAppointment(activeAppointment.id, {
                          master: master.id,
                          hour: null,
                        })
                      }
                    >
                      <img src={master.photo} alt={master.name} />
                      <span>
                        <strong>{master.name}</strong>
                        <small>{master.role}</small>
                        <em>Рейтинг {master.rating}</em>
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {activeAppointment?.master && (
              <>
                <div className="stepTitle">4. Выберите время</div>
                <div className="timeGrid">
                  {hours.map((hour) => {
                    const disabled =
                      isBooked(activeAppointment.master, hour) ||
                      isPast(hour) ||
                      isUsedByAnotherAppointment(activeAppointment.id, hour);
                    const selected = activeAppointment.hour === hour;
                    return (
                      <button
                        key={hour}
                        className={[
                          "timeBtn",
                          selected ? "selectedTime" : "",
                          disabled ? "disabledTime" : "",
                        ].join(" ")}
                        disabled={disabled}
                        onClick={() =>
                          updateAppointment(activeAppointment.id, { hour })
                        }
                      >
                        {hour}:00
                      </button>
                    );
                  })}
                </div>
                <div className="selectText">
                  Недоступное время уже занято или выбрано для другой процедуры.
                </div>
              </>
            )}

            {canShowClientData && (
              <div className="clientData">
                <div className="stepTitle">5. Ваши данные</div>
                <input
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
                <input
                  placeholder="Номер телефона"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
                <button className="bookBtn" onClick={book}>
                  Подтвердить запись
                </button>
              </div>
            )}
          </section>
        </aside>
      </main>
    </div>
  );
}
