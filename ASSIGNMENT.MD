# Assignment: Exercise

- ให้สร้าง Server ขึ้นมาด้วย Express ที่มี API ตามใน API Document ด้านล่าง

## API Document

| Requirement | HTTP Status Code (Success) | Response (Success) | HTTP Status Code (Fail) | Response (Fail) | HTTP Method | Endpoint |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| User สามารถดูข้อมูลโปรไฟล์ของ John | 200 | ดูโค้ดด้านล่าง | - | - | **GET** | `/profiles` |

### Response (Success) Example
```json
{
    "data": {
        "name": "john",
        "age": 20
    }
}