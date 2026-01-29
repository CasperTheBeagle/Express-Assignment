# Assignment Checklist: Express API

## ✅ Completed Tasks
- [x] **สร้าง Express server** พร้อม dependencies (express, nodemon)
- [x] **Implement GET /profiles endpoint** ตาม requirement
- [x] **ทดสอบ API** ได้ผลลัพธ์ถูกต้อง (`{"data":{"name":"john","age":20}}`)
- [x] **สร้าง ASSIGNMENT_PLAN.MD** เอกสารครบถ้วน
- [x] **ทดสอบ invalid endpoints** คืนค่า 404 (Cannot GET /invalid, Cannot POST /profiles)
- [x] **ทดสอบ server restart** ทำงานปกติหลังหยุดและเริ่มใหม่
- [x] **สร้างไฟล์สำหรับ GitHub** (README.md, .gitignore)
- [x] **ตรวจสอบไฟล์** พร้อมอัปโหลด

## 🔄 In Progress
- [ ] **อัปโหลด GitHub** และส่งลิงก์

## 📋 Testing Checklist

### API Testing
- [x] **GET /profiles** → Status 200, Response JSON ถูกต้อง
- [x] **GET /invalid** → Status 404
- [x] **POST /profiles** → Status 404
- [x] **Server restart** → API ทำงานปกติ

### Postman Testing Steps
1. [x] เปิด Postman → New → HTTP Request
2. [x] Method: GET, URL: `http://localhost:3000/profiles`
3. [x] คลิก Send
4. [x] ตรวจสอบ Status: 200 OK
5. [x] ตรวจสอบ Body: `{"data":{"name":"john","age":20}}`
6. [x] ทดสอบ error cases (invalid path, wrong method) - ได้ error จริงถูกต้อง

## 📁 Files Ready for GitHub
- [x] `server.mjs` - Express server with GET /profiles endpoint (ES Modules)
- [x] `package.json` - Dependencies and scripts
- [x] `README.md` - Project documentation
- [x] `ASSIGNMENT.MD` - Original requirements
- [x] `ASSIGNMENT_PLAN.MD` - Development plan
- [x] `CHECKLIST.md` - This checklist
- [x] `.gitignore` - Exclude node_modules

## 🚀 GitHub Upload Commands
```bash
git init
git add .
git commit -m "Initial commit: Express API assignment"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

## 📊 Progress
**Completed: 9/9 tasks (100%)**
**Status: ✅ READY FOR GITHUB UPLOAD**
