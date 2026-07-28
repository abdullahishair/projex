# Project Scripts

This document explains the available commands used for development, building, database management, and production deployment.

## Development

### Start Development Server

```bash
npm run dev
```

Runs the application in development mode with file watching and automatic restart.

---

## Build

### Build Application

```bash
npm run build
```

Creates the production build

---

## Production

### Start Production Server

```bash
npm run start
```

Starts the compiled production application.

---

## Database

### Run Database Seed

```bash
npm run prisma:seed
```

Executes Prisma seed scripts to insert initial database records.

---

### Generate Prisma Client

```bash
npm run prisma:generate
```

Generates the Prisma client based on the current schema.

---

### Run Database Migration

```bash
npm run prisma:migrate
```

Creates and applies database migrations.

---

### Open Prisma Studio

```bash
npm run prisma:studio
```

Opens Prisma Studio for viewing and managing database data.

---
