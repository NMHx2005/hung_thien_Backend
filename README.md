# Backend Website HungThien

## Tổng quan
Repository này chứa mã nguồn backend cho dự án website HungThien. Backend được xây dựng bằng Node.js với Express và TypeScript, sử dụng MongoDB làm cơ sở dữ liệu.

## Công nghệ
- **Node.js**
- **Express**: v4.18.2
- **TypeScript**: v5.0.3
- **MongoDB (Mongoose)**: v7.0.3
- **JWT**: v9.0.0
- **Bcrypt**: v2.4.3
- **Cloudinary**: v1.41.0
- **Nodemailer**: v6.9.1
- **Multer**: v1.4.5-lts.1
- **Winston**: v3.8.2
- **Sharp**: v0.33.5

## Yêu cầu hệ thống
- Node.js (v16+)
- MongoDB
- Tài khoản Cloudinary (cho lưu trữ hình ảnh)

## Bắt đầu

### Cài đặt
1. Clone repository
```bash
git clone <đường-dẫn-repository>
cd website-hungthien-server
```

2. Cài đặt các gói phụ thuộc
```bash
npm install
```

### Cấu hình môi trường
Tạo file `.env` ở thư mục gốc và thêm các biến môi trường sau:

```
# Cấu hình Server
PORT=5000
NODE_ENV=development

# Cấu hình MongoDB
MONGODB_URI=mongodb://localhost:27017/hungthien

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=90d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Nodemailer (Tùy chọn nếu sử dụng chức năng gửi email)
MAIL_HOST=smtp.example.com
MAIL_PORT=587
MAIL_USER=your_email@example.com
MAIL_PASSWORD=your_email_password
MAIL_FROM=no-reply@hungthien.com
```

### Phát triển
Để khởi động máy chủ phát triển với nodemon:
```bash
npm run dev
```

### Build cho môi trường Production
Để tạo bản build cho production:
```bash
npm run build
```

### Chạy ở môi trường Production
Để chạy ứng dụng ở chế độ production:
```bash
npm start
```

### Kiểm thử
Để chạy bộ kiểm thử:
```bash
npm test
```

## Cấu trúc dự án
```
website-hungthien-server/
  ├── src/
  │   ├── app.ts                # Điểm vào ứng dụng
  │   ├── config/               # Cấu hình ứng dụng
  │   ├── controllers/          # Bộ điều khiển xử lý logic nghiệp vụ
  │   ├── middleware/           # Middleware
  │   ├── models/               # Mô hình dữ liệu (Mongoose)
  │   ├── routes/               # Định nghĩa các route API
  │   ├── services/             # Các dịch vụ (email, upload, vv.)
  │   ├── utils/                # Tiện ích và trợ giúp
  │   └── types/                # Định nghĩa kiểu TypeScript
  ├── dist/                     # Mã đã được biên dịch (tạo sau khi build)
  ├── tests/                    # Thư mục chứa các file kiểm thử
  ├── .env                      # Biến môi trường (không đưa vào git)
  ├── tsconfig.json             # Cấu hình TypeScript
  ├── jest.config.js            # Cấu hình Jest
  └── package.json              # Các phụ thuộc và script của dự án
```

## Tính năng API
Backend cung cấp các API cho các chức năng sau:
- Xác thực người dùng (đăng ký, đăng nhập, quên mật khẩu)
- Quản lý người dùng
- Tải lên và quản lý hình ảnh với Cloudinary
- [Thêm các chức năng khác của dự án HungThien]

## Bảo mật
- Helmet để bảo vệ các HTTP header
- Rate limiting để ngăn chặn tấn công brute force
- Mã hóa mật khẩu với bcrypt
- Xác thực với JWT
- Xác thực dữ liệu đầu vào với express-validator

## Ghi log
- Sử dụng Winston để ghi log
- Morgan cho HTTP request logging

## Lưu ý
Đây là phần server-side của dự án website HungThien. Đảm bảo bạn cũng thiết lập dịch vụ frontend để có đầy đủ chức năng.