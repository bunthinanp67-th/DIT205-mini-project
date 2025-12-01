# คู่มือการเปลี่ยน Database

## 1. PostgreSQL

### 1.1 แก้ไข `prisma/schema.prisma`
```prisma
datasource db {
  provider = "postgresql"  // เปลี่ยนจาก mysql
  url      = env("DATABASE_URL")
}
```

### 1.2 แก้ไข `.env`
```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
```

### 1.3 แก้ไข `docker-compose.yml` (ถ้าใช้ Docker)
```yaml
services:
  db:
    image: postgres:15
    container_name: nextapp-db
    restart: unless-stopped
    environment:
      POSTGRES_DATABASE: ${POSTGRES_DATABASE}
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    ports:
      - "5432:5432"
    volumes:
      - db_data:/var/lib/postgresql/data
```

### 1.4 รันคำสั่ง
```bash
npx prisma migrate dev --name init
npx prisma generate
```

---

## 2. SQLite (สำหรับ Development)

### 2.1 แก้ไข `prisma/schema.prisma`
```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}
```

### 2.2 แก้ไข `.env`
```
DATABASE_URL="file:./dev.db"
```

### 2.3 รันคำสั่ง
```bash
npx prisma migrate dev --name init
npx prisma generate
```

**หมายเหตุ:** SQLite ไม่ต้องใช้ Docker หรือ server แยก

---

## 3. MongoDB (ใช้ Prisma MongoDB)

### 3.1 ติดตั้ง Prisma MongoDB
```bash
npm install prisma-mongodb
```

### 3.2 แก้ไข `prisma/schema.prisma`
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mongodb"
  url      = env("DATABASE_URL")
}

// Models จะต้องใช้ @id String @default(auto()) @map("_id") @db.ObjectId
model User {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  name      String
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  posts     Post[]
}

model Post {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  String   @db.ObjectId
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### 3.3 แก้ไข `.env`
```
DATABASE_URL="mongodb://USER:PASSWORD@localhost:27017/DATABASE_NAME"
```

---

## 4. SQL Server

### 4.1 แก้ไข `prisma/schema.prisma`
```prisma
datasource db {
  provider = "sqlserver"
  url      = env("DATABASE_URL")
}
```

### 4.2 แก้ไข `.env`
```
DATABASE_URL="sqlserver://SERVER:PORT;database=DATABASE_NAME;user=USER;password=PASSWORD;encrypt=true"
```

---

## 5. CockroachDB

### 5.1 แก้ไข `prisma/schema.prisma`
```prisma
datasource db {
  provider = "cockroachdb"
  url      = env("DATABASE_URL")
}
```

### 5.2 แก้ไข `.env`
```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:26257/DATABASE_NAME?sslmode=require"
```

---

## ขั้นตอนทั่วไปหลังเปลี่ยน Database

1. **ลบ migration เก่า** (ถ้าต้องการเริ่มใหม่):
   ```bash
   rm -rf prisma/migrations
   ```

2. **สร้าง migration ใหม่**:
   ```bash
   npx prisma migrate dev --name init
   ```

3. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

4. **Seed ข้อมูล** (ถ้ามี):
   ```bash
   node prisma/seed.js
   ```

5. **ตรวจสอบการเชื่อมต่อ**:
   ```bash
   npx prisma studio
   ```

---

## หมายเหตุสำคัญ

- **MySQL → PostgreSQL**: Schema ส่วนใหญ่จะทำงานได้เหมือนกัน แต่ควรตรวจสอบ syntax ที่แตกต่างกัน
- **SQL → NoSQL (MongoDB)**: ต้องเปลี่ยน schema มาก เพราะ MongoDB ใช้ document-based
- **Production**: ควรใช้ managed database service เช่น:
  - **PostgreSQL**: Supabase, Neon, Railway
  - **MySQL**: PlanetScale, Railway
  - **MongoDB**: MongoDB Atlas

