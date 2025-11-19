# MarketAgro MVP scaffold

This repository contains a minimal scaffold for MarketAgro MVP:
- backend: Express + Postgres
- frontend: Next.js
- docker-compose to run DB, server and web

## Quick start (local)
1. Make sure Docker and Docker Compose are installed.
2. From the project root, run:
   ```
   docker-compose up --build
   ```
3. Create DB schema and seed:
   - Connect to the Postgres container (psql) or run the SQL files located at `db/schema.sql` and `db/seed.sql`.

## Structure
- /server - Express API
- /web - Next.js frontend
- docker-compose.yml - runs db, server and web

