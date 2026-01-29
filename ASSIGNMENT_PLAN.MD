# Assignment Plan: Express API Development

## โครงสร้างโปรเจค
```
Express-Assignment/
├── package.json
├── server.js
├── ASSIGNMENT.MD
└── ASSIGNMENT_PLAN.MD
```

## ขั้นตอนการพัฒนา

### 1. ติดตั้ง Dependencies
- Express.js framework
- nodemon (สำหรับ development)

### 2. สร้าง Express Server
- สร้างไฟล์ `server.js`
- เชื่อมต่อกับ Express
- กำหนด port (เช่น 3000)

### 3. สร้าง API Endpoint
- **GET** `/profiles`
- คืนค่า JSON response ตามที่กำหนด:
```json
{
    "data": {
        "name": "john",
        "age": 20
    }
}
```

### 4. ทดสอบ API
- ใช้ Postman หรือ curl ทดสอบ endpoint
- ตรวจสอบ response format และ status code 200

## Technical Requirements
- HTTP Method: GET
- Endpoint: `/profiles`
- Success Status Code: 200
- Response Format: JSON ที่มี `data` object ภายในมี `name` และ `age`

## การรันโปรเจค
```bash
npm install
npm start
# หรือสำหรับ development
npm run dev
```

## การทดสอบ
```bash
curl http://localhost:3000/profiles
```
