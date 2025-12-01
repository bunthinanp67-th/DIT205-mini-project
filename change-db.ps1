# PowerShell Script สำหรับเปลี่ยน Database จาก dit205 เป็น dit205bymo

Write-Host "=== เปลี่ยน Database จาก dit205 เป็น dit205bymo ===" -ForegroundColor Cyan

# อ่านไฟล์ .env
$envFile = ".env"
if (-not (Test-Path $envFile)) {
    Write-Host "ไม่พบไฟล์ .env" -ForegroundColor Red
    exit 1
}

Write-Host "`nกำลังอ่านไฟล์ .env..." -ForegroundColor Yellow
$envContent = Get-Content $envFile -Raw

# แก้ไข DATABASE_URL
if ($envContent -match 'DATABASE_URL="mysql://([^:]+):([^@]+)@([^:]+):(\d+)/([^"]+)"') {
    $user = $matches[1]
    $password = $matches[2]
    $host = $matches[3]
    $port = $matches[4]
    $oldDb = $matches[5]
    
    Write-Host "พบ Database เก่า: $oldDb" -ForegroundColor Yellow
    
    $newDb = "dit205bymo"
    $newDatabaseUrl = "mysql://${user}:${password}@${host}:${port}/${newDb}"
    
    # แทนที่ DATABASE_URL
    $envContent = $envContent -replace 'DATABASE_URL="[^"]+"', "DATABASE_URL=`"$newDatabaseUrl`""
    
    # แทนที่ MYSQL_DATABASE (ถ้ามี)
    if ($envContent -match 'MYSQL_DATABASE=') {
        $envContent = $envContent -replace 'MYSQL_DATABASE=[^\r\n]+', "MYSQL_DATABASE=$newDb"
    }
    
    # บันทึกไฟล์
    $envContent | Set-Content $envFile -Encoding UTF8
    
    Write-Host "✓ แก้ไขไฟล์ .env เรียบร้อย" -ForegroundColor Green
    Write-Host "  Database ใหม่: $newDb" -ForegroundColor Green
    Write-Host "  DATABASE_URL: $newDatabaseUrl" -ForegroundColor Gray
    
} else {
    Write-Host "ไม่พบ DATABASE_URL ในรูปแบบที่คาดหวัง" -ForegroundColor Red
    Write-Host "กรุณาแก้ไขไฟล์ .env ด้วยตนเอง" -ForegroundColor Yellow
    exit 1
}

Write-Host "`n=== ขั้นตอนต่อไป ===" -ForegroundColor Cyan
Write-Host "1. สร้าง database ใหม่ด้วยคำสั่ง SQL:" -ForegroundColor Yellow
Write-Host "   CREATE DATABASE dit205bymo;" -ForegroundColor White
Write-Host "`n2. รัน migration:" -ForegroundColor Yellow
Write-Host "   npx prisma migrate dev" -ForegroundColor White
Write-Host "   npx prisma generate" -ForegroundColor White
Write-Host "`n3. (ถ้ามีข้อมูลเก่า) Export และ Import ข้อมูล" -ForegroundColor Yellow

