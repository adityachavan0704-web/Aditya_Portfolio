# Database — MySQL Setup

## Prerequisites
- MySQL 8.x or MariaDB 10.x installed and running

---

## 1. Import the schema

Open a terminal and run:

```bash
mysql -u root -p < schema.sql
```

This creates the `portfolio_db` database and the `contacts` table.

---

## 2. (Optional) Load seed data

```bash
mysql -u root -p portfolio_db < seed.sql
```

This inserts 3 sample contact rows so you can verify everything works.

---

## 3. Verify

```sql
USE portfolio_db;
SHOW TABLES;
SELECT * FROM contacts;
```

---

## Table: `contacts`

| Column       | Type              | Description                        |
|--------------|-------------------|------------------------------------|
| `id`         | INT UNSIGNED (PK) | Auto-increment primary key         |
| `name`       | VARCHAR(100)      | Sender's full name                 |
| `email`      | VARCHAR(150)      | Sender's email address             |
| `phone`      | VARCHAR(20)       | Phone number (optional)            |
| `message`    | TEXT              | Message body                       |
| `created_at` | TIMESTAMP         | Row creation time (auto-set)       |
| `updated_at` | TIMESTAMP         | Last update time (auto-set)        |

---

## Connection config (in `backend/.env`)

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=portfolio_db
```
