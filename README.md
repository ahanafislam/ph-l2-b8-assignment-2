
# EventHive API

EventHive is a backend API for an event and ticket booking system. Organizers can create events, and attendees can book tickets for them. The API keeps track of available seats, so you can't book more tickets than what is left.

## Links

- Live URL: https://ph-l2-b8-assignment-2.vercel.app
- GitHub: https://github.com/ahanafislam/ph-l2-b8-assignment-2
- Interview video: https://drive.google.com/drive/folders/1pSn5R4QMeAKj_GGBovVTi0xyF6d5CkVz

## Tech Stack

- Node.js, TypeScript (strict mode)
- Express 5
- PostgreSQL with `pg` (raw SQL, no ORM)
- bcryptjs for password hashing
- jsonwebtoken for JWT authentication

## Features

- Signup and login with JWT
- Two roles: `attendee` and `organizer`
- Organizers can create, update and delete their own events
- Anyone can see and search events
- Attendees can book tickets and cancel their own bookings
- Available seats are updated on booking, cancel and event update
- Organizers can't book their own events
    
## Project Structure

```text
src/
├── app.ts
├── server.ts
├── config/        (db and env)
├── middleware/    (auth, permission, error handler)
├── types/
├── utils/         (AppError, sendResponse, parseId)
└── modules/
    ├── auth/
    ├── event/
    └── booking/
```

Each module has its own route, controller, service, validation and interface file.

## Setup

1. Clone the project and install packages

```bash
git clone https://github.com/ahanafislam/ph-l2-b8-assignment-2.git
cd ph-l2-b8-assignment-2
npm install
```

2. Create a `.env` file (see below)
3. Run the project

```bash
npm run dev
```

The tables are created automatically when the server starts.

## Environment Variables Example

```env
PORT=5000
DATABASE_URL=postgresql://user:password@host:5432/dbname
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

## API Endpoints

Base URL: `https://ph-l2-b8-assignment-2.vercel.app/api/v1`

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/auth/signup` | Public | Register a new user |
| POST | `/auth/login` | Public | Login and get a token |
| POST | `/events` | Organizer | Create an event |
| GET | `/events` | Public | Get all events (`?search=` is optional) |
| GET | `/events/:id` | Public | Get one event with organizer info |
| PATCH | `/events/:id` | Organizer (owner) | Update an event |
| DELETE | `/events/:id` | Organizer (owner) | Delete an event |
| POST | `/bookings` | Logged in user | Book tickets |
| GET | `/bookings` | Logged in user | Get my bookings |
| PATCH | `/bookings/:id/cancel` | Logged in user (owner) | Cancel my booking |

For protected routes, send the token in the header:

```text
Authorization: Bearer <token>
```

### Request Bodies

Signup (`role` is optional, default is `attendee`)

```json
{ "name": "Sarah Connor", "email": "sarah@eventhive.com", "password": "securePassword123", "role": "organizer" }
```

Login

```json
{ "email": "sarah@eventhive.com", "password": "securePassword123" }
```

Create event

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

Update event (send at least one field)

```json
{ "title": "TypeScript Masterclass", "total_seats": 60 }
```

Book tickets

```json
{ "event_id": 1, "tickets_booked": 2 }
```

### Business Rules

- On booking: event must exist (404), organizer can't book own event (403), event date must not be passed (400), enough seats must be left (400). Then `total_price = price * tickets_booked`.
- On cancel: booking must exist (404), must be yours (403), must not be cancelled already (409), event date must not be passed (400). The seats go back to the event.
- On update: if `total_seats` changes, `available_seats = new total_seats - confirmed tickets sold`. If it becomes less than 0, it returns 400.
- On delete: an event with confirmed bookings can't be deleted (400).

### Response Format

Success

```json
{ "success": true, "message": "Operation description", "data": {} }
```

Error

```json
{ "success": false, "message": "Validation Error", "errors": [{ "field": "email", "message": "Please provide valid email" }] }
```

The `errors` array only comes for validation errors.

### Status Codes

| Code | Meaning |
| :--- | :--- |
| 200 | OK |
| 201 | Created |
| 400 | Validation error or business rule failed |
| 401 | Token missing or invalid |
| 403 | No permission |
| 404 | Not found |
| 409 | Conflict (duplicate email or already cancelled) |
| 500 | Server error |