# วิธีเปลี่ยน Database จาก `dit205` เป็น `dit205bymo`

## วิธีที่ 1: สร้าง Database ใหม่ (แนะนำถ้ายังไม่มีข้อมูลสำคัญ)

### ขั้นตอน:

1. **แก้ไขไฟล์ `.env`** - เปลี่ยนชื่อ database ใน `DATABASE_URL`:
   ```
   DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/dit205bymo"
   ```
   
   และถ้าใช้ Docker แก้ไข:
   ```
   MYSQL_DATABASE=dit205bymo
   ```

2. **สร้าง Database ใหม่** - ใช้ MySQL client หรือคำสั่ง:
   ```sql
   CREATE DATABASE dit205bymo;
   ```

3. **รัน Migration**:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

---

## วิธีที่ 2: ย้ายข้อมูลจาก Database เก่า (ถ้ามีข้อมูลสำคัญ)

### ขั้นตอน:

1. **Export ข้อมูลจาก database เก่า**:
   ```bash
   mysqldump -u USER -p dit205 > dit205_backup.sql
   ```

2. **สร้าง Database ใหม่**:
   ```sql
   CREATE DATABASE dit205bymo;
   ```

3. **Import ข้อมูลเข้า database ใหม่**:
   ```bash
   mysql -u USER -p dit205bymo < dit205_backup.sql
   ```

4. **แก้ไขไฟล์ `.env`**:
   ```
   DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/dit205bymo"
   ```

5. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

---

## วิธีที่ 3: ใช้ SQL Command โดยตรง (ถ้าเชื่อมต่อ MySQL ได้)

```sql
-- สร้าง database ใหม่
CREATE DATABASE dit205bymo;

-- Copy ข้อมูล (ถ้าต้องการ)
CREATE TABLE dit205bymo.user LIKE dit205.user;
INSERT INTO dit205bymo.user SELECT * FROM dit205.user;

CREATE TABLE dit205bymo.post LIKE dit205.post;
INSERT INTO dit205bymo.post SELECT * FROM dit205.post;
```

---

## ตรวจสอบการเชื่อมต่อ

หลังจากเปลี่ยนแล้ว ตรวจสอบด้วย:
```bash
npx prisma studio
```

หรือทดสอบในแอป:
```bash
npm run dev
```

