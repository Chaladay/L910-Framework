# L910-Framework

Минималистичный веб-фреймворк для Node.js без использования Express.

## Вариант
Театральная афиша

---

## Сущность 1: Спектакли (performances)

Поля:
- id (string)
- название (string)
- длительность (number)
- премьера (boolean)
- дата_премьеры (Date string)
- актерский_состав (Array)

---

## Сущность 2: Зрительные залы (halls)

Поля:
- id (string)
- название_зала (string)
- количество_мест (number)
- доступен (boolean)
- дата_ремонта (Date string)
- удобства (Array)

---

## API маршруты

### Спектакли
- GET /performances
- GET /performances/:id
- POST /performances
- PUT /performances/:id
- PATCH /performances/:id
- DELETE /performances/:id

### Залы
- GET /halls
- GET /halls/:id
- POST /halls
- PUT /halls/:id
- PATCH /halls/:id
- DELETE /halls/:id
