FROM node:20-alpine AS builder

WORKDIR /app

ENV NODE_ENV=production

# ติดตั้ง dependencies
COPY package.json package-lock.json ./
RUN npm ci

# คัดลอกโค้ดส่วนที่เหลือและ build
COPY . .

# สร้าง Prisma client และ build Next.js
RUN npx prisma generate && npm run build

FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# คัดลอกไฟล์ที่จำเป็นจาก builder stage
COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/.next ./.next
# โปรเจกต์นี้ไม่ได้ใช้โฟลเดอร์ public ถ้าคุณสร้างในอนาคตค่อยเพิ่ม COPY กลับมาได้
COPY --from=builder /app/prisma ./prisma

# ติดตั้ง production dependencies เท่านั้น
RUN npm ci --omit=dev

# พอร์ตที่ Next.js ใช้งาน
EXPOSE 3000

# ตัวแปรที่ต้องถูกส่งเข้ามาจาก .env / Jenkins / docker-compose
ENV PORT=3000

# รัน migrate ให้ DB ทัน schema แล้วค่อย start app
CMD ["sh", "-c", "npx prisma migrate deploy && npm run start"]


