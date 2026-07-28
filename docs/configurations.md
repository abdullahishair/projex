# Configuration

This project uses environment variables for application settings, authentication, database connectivity, and file storage.

---

## Application

```env
MODE=DEVELOPMENT
PORT=3000
```

| Variable | Description |
|----------|-------------|
| `MODE` | Application environment (e.g. `DEVELOPMENT` or `PRODUCTION`). |
| `PORT` | Port on which the server will run. |

---

## Authentication

```env
JWT_SECRET=your_jwt_secret_here
```

`JWT_SECRET` is used to sign and verify JSON Web Tokens (JWT). It should be a secure, randomly generated value.

### Generate a JWT Secret

Run the following command in your terminal:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the generated output into your `.env` file.

---

## Database

```env
DATABASE_URL=your_postgresql_connection_string
```

Provide a PostgreSQL connection string.

This can point to:

- Local PostgreSQL
- Supabase PostgreSQL
- Neon
- Railway
- Any PostgreSQL-compatible provider

---

## Supabase Storage

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_BUCKET_NAME=your_storage_bucket_name
```

| Variable | Description |
|----------|-------------|
| `SUPABASE_URL` | Your Supabase project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side service role key. Keep this secret. |
| `SUPABASE_BUCKET_NAME` | Storage bucket used for uploaded files. |