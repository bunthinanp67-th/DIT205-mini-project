# Next.js Full-Stack App Router (Tailwind) — Example Project

This project uses:
- Next.js (App Router)
- Prisma (MySQL/Postgres)
- NextAuth (Credentials + Prisma adapter)
- Tailwind CSS

## Quickstart (local)

1. Install
   ```
   npm install
   ```

2. Configure `.env` (see `.env.example`)
   ```
   DATABASE_URL="mysql://USER:PASS@localhost:3306/dit205bymo"
   NEXTAUTH_SECRET="replace_with_random_secret"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. Run Prisma migrate / generate and seed:
   ```
   npx prisma migrate dev --name init
   npx prisma generate
   node prisma/seed.js
   ```

4. Run dev server:
   ```
   npm run dev
   ```

## การใช้ Docker

### ข้อกำหนดเบื้องต้น
- Docker และ Docker Compose ติดตั้งแล้ว
- ไฟล์ `.env` ถูกตั้งค่าเรียบร้อย

### ขั้นตอนการใช้งาน

1. **สร้างไฟล์ `.env`** (ถ้ายังไม่มี):
   ```env
   # Database Configuration
   MYSQL_DATABASE=dit205bymo
   MYSQL_USER=nextapp
   MYSQL_PASSWORD=your_password
   MYSQL_ROOT_PASSWORD=your_root_password
   DATABASE_URL="mysql://nextapp:your_password@db:3306/dit205bymo"

   # NextAuth Configuration
   NEXTAUTH_SECRET="your-random-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   NEXT_PUBLIC_API_URL="http://localhost:3000"

   # Port Configuration (optional)
   FRONTEND_PORT=3000
   ```

2. **Build และรัน containers:**
   ```bash
   docker compose up -d --build
   ```

3. **ตรวจสอบสถานะ:**
   ```bash
   docker compose ps
   ```

4. **ดู logs:**
   ```bash
   # ดู logs ทั้งหมด
   docker compose logs -f

   # ดู logs เฉพาะ web service
   docker compose logs -f web

   # ดู logs เฉพาะ database
   docker compose logs -f db
   ```

5. **หยุด containers:**
   ```bash
   docker compose down
   ```

6. **หยุดและลบ volumes (ลบข้อมูล database):**
   ```bash
   docker compose down -v
   ```

### คำสั่งที่มีประโยชน์

```bash
# รัน migration ใหม่
docker compose exec web npx prisma migrate deploy

# Generate Prisma Client
docker compose exec web npx prisma generate

# เปิด Prisma Studio
docker compose exec web npx prisma studio

# เข้าถึง MySQL shell
docker compose exec db mysql -u nextapp -p dit205bymo

# Restart service
docker compose restart web
```

## การใช้ Jenkinsfile สำหรับ CI/CD

### ข้อกำหนดเบื้องต้น
- Jenkins server ติดตั้งและรันอยู่
- Docker และ Docker Compose ติดตั้งบน Jenkins server
- Jenkins มีสิทธิ์เข้าถึง Git repository

### การตั้งค่า Jenkins

1. **สร้าง Jenkins Pipeline Job:**
   - ไปที่ Jenkins Dashboard
   - คลิก "New Item"
   - เลือก "Pipeline"
   - ตั้งชื่อ job

2. **ตั้งค่า Pipeline:**
   - ใน Pipeline definition เลือก "Pipeline script from SCM"
   - เลือก Git
   - ใส่ Repository URL
   - Branch: `*/main` (หรือ branch ที่ต้องการ)
   - Script Path: `Jenkinsfile`

3. **เพิ่ม Jenkins Credentials:**
   ไปที่ Jenkins > Manage Jenkins > Credentials > Add Credentials และเพิ่ม:
   
   - `FRONTEND_PORT` (String) - พอร์ตที่ใช้ (default: 3000)
   - `MYSQL_DATABASE` (String) - ชื่อ database (default: dit205bymo)
   - `MYSQL_USER` (String) - MySQL username
   - `MYSQL_PASSWORD` (Secret) - MySQL password
   - `MYSQL_ROOT_PASSWORD` (Secret) - MySQL root password
   - `NEXTAUTH_SECRET` (Secret) - NextAuth secret key

### Pipeline Stages

Jenkinsfile จะรัน pipeline ตามขั้นตอนต่อไปนี้:

1. **Checkout** - ดึงโค้ดจาก Git repository
2. **Build** - Build Docker images ด้วย `docker compose build`
3. **Deploy** - Deploy containers ด้วย `docker compose up -d`
4. **Health Check** - ตรวจสอบว่า service ทำงานปกติ (รอสูงสุด 50 วินาที)

### การตั้งค่า Triggers

ใน Jenkinsfile มี 2 วิธีในการ trigger build:

**วิธีที่ 1: Poll SCM (ปัจจุบันเปิดใช้งาน)**
```groovy
pollSCM('H/5 * * * *')  // ตรวจสอบทุก 5 นาที
```

**วิธีที่ 2: Git Webhook (แนะนำสำหรับ production)**
- Comment บรรทัด `pollSCM`
- ตั้งค่า Git webhook ที่ชี้ไปที่ Jenkins URL
- ตัวอย่าง: `http://your-jenkins-url/github-webhook/`

### การตรวจสอบการ Deploy

หลังจาก deploy สำเร็จ:
- ตรวจสอบ logs: `docker compose logs -f`
- ตรวจสอบ health: `curl http://localhost:3000`
- ตรวจสอบ containers: `docker compose ps`

### Troubleshooting

**ปัญหา: Build ล้มเหลว**
- ตรวจสอบว่า Docker และ Docker Compose ติดตั้งแล้ว
- ตรวจสอบว่า `.env` หรือ credentials ถูกตั้งค่าเรียบร้อย
- ดู logs: `docker compose logs`

**ปัญหา: Database connection error**
- ตรวจสอบว่า database container รันอยู่: `docker compose ps db`
- ตรวจสอบ DATABASE_URL ใน `.env` หรือ credentials
- ตรวจสอบว่า database พร้อมใช้งาน: `docker compose exec db mysqladmin ping -h localhost`

**ปัญหา: Port ถูกใช้งานแล้ว**
- เปลี่ยน `FRONTEND_PORT` ใน `.env` หรือ credentials
- ตรวจสอบ port ที่ใช้: `netstat -an | grep 3000`

## Deployment suggestions
- Vercel + PlanetScale: use PlanetScale for MySQL and follow PlanetScale's recommended workflow (deploy using `prisma db push` or use PlanetScale recommended steps).
- Vercel + Supabase: switch Prisma provider to `postgresql` and set `DATABASE_URL` to Supabase's connection string.

For step-by-step deploy to Vercel + PlanetScale or Supabase, see the bottom of this README.
