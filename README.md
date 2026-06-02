# auth

Authentication and user management service for the prompt-optimizer platform. Handles registration, login, JWT token issuance, and Google OAuth. Publishes user-related events to the shared RabbitMQ notification exchange.

## Stack

- NestJS + Fastify
- MongoDB (user profiles)
- RabbitMQ `shared-rabbitmq` — publishes to `ex.notification` (topic)
- JWT (access 5 min / refresh 7 days)
- Google Auth Library (OAuth)

## Setup

```bash
cp .env.dist .env
# fill in MONGO_URI, JWT_SECRET, GOOGLE_CLIENT_ID
npm install
```

Start infrastructure first:

```bash
cd ../local-infra && docker compose up -d
```

## Run

```bash
# development (watch mode)
npm run start:dev

# production
npm run start:prod
```

Listens on `PORT` (default **3000**).

## Key env vars

| Variable | Description |
|---|---|
| `PORT` | HTTP port (default `3000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for signing JWT tokens |
| `JWT_EXPIRES_ACCESS` | Access token TTL in ms (default `300000`) |
| `JWT_EXPIRES_REFRESH` | Refresh token TTL in ms (default `604800000`) |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `RMQ_SHARED_URL` | `amqp://admin:password@localhost:5673` |
| `RMQ_NOTIFICATION_EXCHANGE_NAME` | `ex.notification` |
