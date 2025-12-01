# แก้ไข Database Credentials

## วิธีที่ 1: ใช้ root โดยไม่มี password (ถ้า MySQL local ไม่มี password)

แก้ไข `.env`:
```
DATABASE_URL="mysql://root@localhost:3306/dit205bymo"
```

## วิธีที่ 2: ใช้ root พร้อม password ที่ถูกต้อง

แก้ไข `.env`:
```
DATABASE_URL="mysql://root:YOUR_ACTUAL_PASSWORD@localhost:3306/dit205bymo"
```

## วิธีที่ 3: สร้าง user ใหม่สำหรับ database

ใน MySQL client รัน:
```sql
CREATE USER 'dit205bymo_user'@'localhost' IDENTIFIED BY 'dit205bymo_password';
GRANT ALL PRIVILEGES ON dit205bymo.* TO 'dit205bymo_user'@'localhost';
FLUSH PRIVILEGES;
```

แล้วแก้ไข `.env`:
```
DATABASE_URL="mysql://dit205bymo_user:dit205bymo_password@localhost:3306/dit205bymo"
```

## วิธีที่ 4: ใช้ user ที่มีอยู่แล้ว (nextapp)

แก้ไข `.env`:
```
DATABASE_URL="mysql://nextapp:nextapp_password@localhost:3306/dit205bymo"
```

**หมายเหตุ:** ต้องแน่ใจว่า user `nextapp` มีสิทธิ์เข้าถึง database `dit205bymo`

