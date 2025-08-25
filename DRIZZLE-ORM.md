# Drizzle ORM Integration Guide

This guide documents how Drizzle ORM was added to this Next.js + SQLite static site project, with code snippets, links, and CLI usage.

---

## 1. Install Drizzle ORM and Drizzle Kit

Install the required packages:

```sh
npm install drizzle-orm drizzle-kit --save-dev
```

- [`drizzle-orm`](https://orm.drizzle.team/docs/overview): The ORM library.
- [`drizzle-kit`](https://orm.drizzle.team/docs/kit-overview): CLI for migrations and schema management.

---

## 2. Create a Drizzle Schema

Define your database tables in TypeScript. Example (`lib/schema.ts`):

```ts
import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const posts = sqliteTable("posts", {
  id: integer("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  createdAt: text("created_at").notNull(),
});
```

- [Drizzle Schema Docs](https://orm.drizzle.team/docs/sql-schema-declaration)

---

## 3. Configure Drizzle Kit

Add a `drizzle.config.ts` file at the project root:

```ts
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./lib/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: "./blog.db",
  },
});
```

- [Drizzle Config Docs](https://orm.drizzle.team/docs/drizzle-config-file)

---

## 4. Initialize Drizzle in Your App

Create a Drizzle database instance for SQLite (`lib/drizzle.ts`):

```ts
import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema.js";

const sqlite = new Database("blog.db");
export const db = drizzle(sqlite, { schema });
```

- [Drizzle SQLite Docs](https://orm.drizzle.team/docs/get-started-sqlite)

---

## 5. Use Drizzle in Data Access

Example usage in `lib/db.ts`:

```ts
import { db } from "./drizzle.js";
import { posts } from "./schema.js";
import { eq } from "drizzle-orm";

export function getAllPosts() {
  return db.select().from(posts).orderBy(posts.createdAt).all();
}

export function getPostBySlug(slug) {
  return db.select().from(posts).where(eq(posts.slug, slug)).get();
}
```

- [Drizzle Select Docs](https://orm.drizzle.team/docs/select)
- [Drizzle Operators](https://orm.drizzle.team/docs/operators)

---

## 6. (Optional) Generate and Run Migrations

Drizzle Kit can generate and apply migrations based on your schema:

```sh
npx drizzle-kit generate
npx drizzle-kit push
```

- [Drizzle Migrations](https://orm.drizzle.team/docs/migrations)

---

## Common Drizzle CLI Commands

- `npx drizzle-kit generate` — Generate SQL migrations from your schema.
- `npx drizzle-kit push` — Apply migrations to your database.
- `npx drizzle-kit pull` — Introspect the database and update your schema.
- `npx drizzle-kit studio` — Launch Drizzle Studio (GUI, if installed).
- `npx drizzle-kit check` — Check for schema differences without generating migrations.

See the [Drizzle Kit CLI Docs](https://orm.drizzle.team/docs/kit-overview) for more.

---

## References

- [Drizzle ORM Docs](https://orm.drizzle.team/docs/overview)
- [Drizzle SQLite Guide](https://orm.drizzle.team/docs/get-started-sqlite)
- [Drizzle Kit CLI](https://orm.drizzle.team/docs/kit-overview)

---

> This project now uses Drizzle ORM for all SQLite queries and schema management. See code comments for usage details.
