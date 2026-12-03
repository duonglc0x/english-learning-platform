# Khởi tạo dự án

## 1. Khởi tạo backend — Java Spring Boot với Spring Initializr

### Cấu hình dự án

- **Project:** `Maven`
- **Language:** `Java`
- **SpringBoot:** `4.2.0`

**Project Metadata:**

- **Group:** `com.englishlearning`
- **Artifact:** `english-learning-platform`
- **Package name:** `com.englishlearning`
- **Packaging:** `jar`
- **Configuration:** `YAML`

### Các dependencies

- **Spring Web:** Xây dựng REST API, Controller, HTTP Request/Response.
- **Spring Data JPA:** Ánh xạ Entity, Repository, Hibernate và truy vấn database.
- **MySQL Driver:** Kết nối Spring Boot với cơ sở dữ liệu MySQL.
- **Spring Security:** Đăng nhập, xác thực và phân quyền ADMIN, STUDENT, TEACHER.
- **Validation:** Kiểm tra dữ liệu đầu vào bằng `@NotNull`, `@NotBlank`, `@Email`...
- **Lombok:** Tự động sinh Getter, Setter, Constructor, Builder.
- **Flyway Migration:** Quản lý phiên bản cơ sở dữ liệu và các script SQL.
- **OAuth2 Resource Server:** Hỗ trợ xác thực và kiểm tra JWT Bearer Token.
- **Spring Boot DevTools:** Tự động khởi động lại ứng dụng khi thay đổi code.
- **Java Mail Sender:** Gửi OTP, xác thực email và quên mật khẩu.

### Các dependencies thêm thủ công trong `pom.xml`

#### Flyway MySQL

```xml
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-mysql</artifactId>
</dependency>
```

#### Swagger / OpenAPI

```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>3.2.1</version>
</dependency>
```

#### HTTP Client

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-restclient</artifactId>
</dependency>
```

## 2. Khởi tạo frontend — React + TypeScript với Vite

### Cấu hình dự án

- **Project name:** `.`
- **Package name:** `english-learning-frontend`
- **Select a framework:** `React`
- **Select a variant:** `TypeScript`

### Các dependencies cần thiết cho dự án

#### React Router

Quản lý định tuyến (routing) và điều hướng giữa các trang/view trong ứng dụng React.

```bash
npm install react-router
```

#### Axios

Gửi HTTP request (GET, POST, PUT, DELETE) tới REST API, hỗ trợ interceptor (gắn token, xử lý lỗi tập trung) và tự động parse JSON.

```bash
npm install axios
```

#### TanStack Query

Quản lý server state: caching, tự động refetch, đồng bộ dữ liệu bất đồng bộ, quản lý trạng thái loading/error và mutation.

```bash
npm install @tanstack/react-query
```

#### Zustand

Quản lý client/global state gọn nhẹ (ví dụ: trạng thái sidebar, theme, giỏ hàng tạm, modal), ít boilerplate hơn Redux.

```bash
npm install zustand
```

#### Tailwind CSS

Framework CSS utility-first để xây dựng giao diện nhanh trực tiếp bằng các class tiện ích.

```bash
npm install tailwindcss
```

#### Tailwind CSS Vite Plugin

Plugin tích hợp Tailwind CSS v4 trực tiếp vào build pipeline của Vite.

```bash
npm install @tailwindcss/vite
```

#### Lucide React

Bộ icon SVG nhẹ, đồng bộ nét vẽ, dễ tùy chỉnh kích thước và màu sắc cho React.

```bash
npm install lucide-react
```

#### Sonner

Hiển thị thông báo nổi (toast notification) gọn gàng, hỗ trợ promise toast, action và animation mượt.

```bash
npm install sonner
```

#### React Hook Form

Quản lý form hiệu năng cao, hạn chế re-render không cần thiết khi người dùng nhập liệu.

```bash
npm install react-hook-form
```

#### Zod

Định nghĩa schema và xác thực (validate) dữ liệu theo kiểu TypeScript/JavaScript rõ ràng, an toàn kiểu.

```bash
npm install zod
```

#### Hookform Resolvers

Cầu nối tích hợp các thư viện schema validation như zod vào react-hook-form.

```bash
npm install @hookform/resolvers
```

#### WaveSurfer.js

Render dạng sóng âm thanh (audio waveform) tương tác trên trình duyệt và điều khiển phát nhạc/audio.

```bash
npm install wavesurfer.js
```

#### React Player

Component phát video và media đa nguồn (file mp4/webm, stream, YouTube, Vimeo, SoundCloud...) qua một giao diện thống nhất.

```bash
npm install react-player
```

#### React Markdown

Chuyển đổi và hiển thị chuỗi Markdown thành các element React an toàn (mặc định tránh XSS).

```bash
npm install react-markdown
```

#### Day.js

Xử lý, định dạng, cộng trừ và so sánh ngày giờ với dung lượng nhẹ (thay thế gọn cho Moment.js).

```bash
npm install dayjs
```

#### Recharts

Thư viện vẽ biểu đồ (line, bar, area, pie, composed chart...) xây dựng theo hướng component của React.

```bash
npm install recharts
```

## 3. Kết nối frontend với backend Spring Boot

### Địa chỉ và luồng request khi phát triển

- Frontend: `http://localhost:5173`.
- Backend: `http://localhost:8080`.
- Axios dùng base URL `/api/v1`. Ví dụ, `courseApi.getAll()` gửi request tới `/api/v1/courses`.
- Vite chuyển tiếp các request bắt đầu bằng `/api` tới backend và giữ nguyên đường dẫn.
- Vite dùng `strictPort: true` để báo lỗi khi cổng `5173` đã được sử dụng.

Cấu hình trong `frontend/.env.development`:

```dotenv
VITE_API_BASE_URL=/api/v1
API_PROXY_TARGET=http://localhost:8080
```

Khi đổi cổng backend, cập nhật `API_PROXY_TARGET` tương ứng. Khởi động lại Vite sau khi thay đổi biến môi trường.

### CORS và Spring Security

`CorsConfig` được gắn trực tiếp vào `SecurityFilterChain` và áp dụng cho `/api/**`. Mặc định cho phép hai origin `http://localhost:5173` và `http://127.0.0.1:5173`.

Có thể thay danh sách origin bằng biến môi trường backend `CORS_ALLOWED_ORIGINS`, phân tách bằng dấu phẩy. Cấu hình này dùng khi trình duyệt gọi backend trực tiếp; request qua Vite proxy sử dụng cùng origin với frontend.

- Cho phép đọc công khai bằng `GET /api/v1/courses` và `GET /api/v1/courses/{slug}`.
- Các endpoint khác yêu cầu xác thực; request chưa xác thực nhận HTTP `401`.
- CSRF vẫn được bảo vệ; request ghi thiếu CSRF token có thể nhận HTTP `403`.
- Chưa cấu hình cơ chế đăng nhập/JWT. Cần hoàn thiện phần xác thực trước khi sử dụng các endpoint được bảo vệ.

### Chạy ứng dụng trên PowerShell

Chuẩn bị JDK 21, MySQL và database `english_learning`. Cấu hình `DB_USERNAME` và `DB_PASSWORD` trong môi trường chạy backend; Spring Boot hiện chưa được cấu hình tự đọc file `.env` ở thư mục gốc.

Chạy backend từ thư mục gốc dự án bằng Maven đã cài:

```powershell
cd backend
mvn spring-boot:run
```

Mở terminal khác và chạy frontend từ thư mục gốc dự án:

```powershell
cd frontend
npm.cmd run dev
```

Hiện backend chưa có controller cho `/api/v1/courses`; khi backend khởi động thành công, endpoint này vẫn trả `404` cho đến khi được triển khai. `CourseListPage` cũng chưa được gắn vào `App`. Kiểu `Course` phía frontend mới mô tả các trường trang đang dùng và cần đồng bộ với DTO backend khi triển khai API.

### Triển khai production

Proxy của Vite là cấu hình cho môi trường phát triển. Khi triển khai, cấu hình reverse proxy chuyển `/api` tới Spring Boot hoặc đặt `VITE_API_BASE_URL` thành URL API đầy đủ trước khi build frontend. Nếu frontend và API khác origin, cập nhật `CORS_ALLOWED_ORIGINS` trên backend theo origin frontend thực tế.

Tham khảo: [Vite server proxy](https://vite.dev/config/server-options#server-proxy), [Spring Security CORS](https://docs.spring.io/spring-security/reference/servlet/integrations/cors.html).
