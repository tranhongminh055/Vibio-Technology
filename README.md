# ☣️ VIBIO TECHNOLOGY - DEAD ISLAND SURVIVAL™

<p align="center">
  <img src="wwwroot/images/background.jpg" alt="Dead Island Survival Banner" width="100%" style="border-radius: 10px; max-height: 420px; object-fit: cover;" />
</p>

<p align="center">
  <strong>Cơn Ác Mộng Sinh Tồn Đỉnh Cao Hậu Tận Thế</strong><br/>
  <em>"Sự Sống Sót Là Đặc Quyền Duy Nhất Trong Đêm Tối"</em>
</p>

<p align="center">
  <a href="https://vibiotechnology-dis.web.app"><img src="https://img.shields.io/badge/Official_Website-vibiotechnology--dis.web.app-ff0055?style=for-the-badge&logo=firebase&logoColor=white" alt="Website" /></a>
  <a href="https://dotnet.microsoft.com/"><img src="https://img.shields.io/badge/.NET-10.0_Preview-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" alt=".NET 10" /></a>
  <a href="https://firebase.google.com/"><img src="https://img.shields.io/badge/Hosting-Firebase_v11-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase Hosting" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API"><img src="https://img.shields.io/badge/Audio-Web_Audio_API_Synthesizer-00ff66?style=for-the-badge&logo=soundcharts&logoColor=black" alt="Web Audio API" /></a>
  <a href="#-giấy-phép--bản-quyền"><img src="https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge" alt="License" /></a>
</p>

---

## 📖 MỤC LỤC

1. [Giới Thiệu Dự Án](#-giới-thiệu-dự-án)
2. [Điểm Nhấn Công Nghệ & Trải Nghiệm Web](#-điểm-nhấn-công-nghệ--trải-nghiệm-web)
3. [Tổng Quan Tựa Game: DEAD ISLAND SURVIVAL](#-tổng-quan-tựa-game-dead-island-survival)
   - [Cốt Truyện](#cốt-truyện)
   - [Hệ Thống Nhân Vật (Survivor Classes)](#hệ-thống-nhân-vật-survivor-classes)
   - [Kho Trang Bị & Vũ Khí Sinh Tồn](#kho-trang-bị--vũ-khí-sinh-tồn)
   - [Cấu Hình Yêu Cầu (System Specs)](#cấu-hình-yêu-cầu-system-specs)
4. [Kiến Trúc Kỹ Thuật (Architecture & Tech Stack)](#-kiến-trúc-kỹ-thuật-architecture--tech-stack)
   - [Backend ASP.NET Core 10 MVC](#backend-aspnet-core-10-mvc)
   - [Frontend & Horror HUD Camcorder Engine](#frontend--horror-hud-camcorder-engine)
   - [Hạ Tầng Firebase Hosting](#hạ-tầng-firebase-hosting)
5. [Cấu Trúc Thư Mục Dự Án](#-cấu-trúc-thư-mục-dự-án)
6. [Hướng Dẫn Cài Đặt & Chạy Môi Trường Cục Bộ](#-hướng-dẫn-cài-đặt--chạy-môi-trường-cục-bộ)
7. [Hướng Dẫn Triển Khai (Deployment)](#-hướng-dẫn-triển-khai-deployment)
8. [Tài Liệu API & Điểm Cuối (Endpoints)](#-tài-liệu-api--điểm-cuối-endpoints)
9. [Bảng Phím Tắt Trải Nghiệm HUD (Hotkeys)](#-bảng-phím-tắt-trải-nghiệm-hud-hotkeys)
10. [Liên Hệ & Đội Ngũ Phát Triển](#-liên-hệ--đội-ngũ-phát-triển)

---

## 🎯 GIỚI THIỆU DỰ ÁN

**VIBIO TECHNOLOGY** là nền tảng web tích hợp và cổng thông tin chính thức cho tựa game sinh tồn kinh dị góc nhìn thứ nhất (First-Person Survival Horror) mang tên **DEAD ISLAND SURVIVAL™ (2026)**.

Dự án là sự kết hợp độc đáo giữa:
- **Cổng thông tin & phát hành game đa nền tảng** xây dựng trên kiến trúc máy chủ **ASP.NET Core (.NET 10)** hiện đại.
- **Trải nghiệm mô phỏng máy quay sinh tồn (Outlast 1 Camcorder Simulation Engine)** chạy trực tiếp trên trình duyệt bằng Vanilla JavaScript, HTML5 Canvas và Web Audio API tổng hợp sóng âm thời gian thực.
- **Kênh phân phối Closed Beta & Game Installer**, cho phép người chơi đăng ký cấp mã Beta tự động và tải trực tiếp các bản nén cài đặt (`.exe`, `.7z`, `.zip`).

🌐 **Website trực tuyến:** [https://vibiotechnology-dis.web.app](https://vibiotechnology-dis.web.app)  
📥 **Bản chơi thử nghiệm (Demo .7z ~353MB):** [Tải trực tiếp qua Google Drive](https://drive.google.com/uc?export=download&id=1UetDvIoRzo8Uf58KWLILCmKVbT1BMhq3)

---

## ⚡ ĐIỂM NHẤN CÔNG NGHỆ & TRẢI NGHIỆM WEB

Khác với các trang web quảng bá game thông thường, cổng thông tin VIBIO Technology biến trình duyệt của người dùng thành một **thiết bị máy quay ghi hình hiện trường (Camcorder HUD)** thực thụ:

| Tính Năng Web | Chi Tiết Kỹ Thuật |
| :--- | :--- |
| **👁️ Chế Độ Night Vision (Hồng Ngoại)** | Chuyển đổi toàn bộ giao diện sang phổ màu xanh huỳnh quang phosphor (`#00ff66`), kích hoạt CRT Scanlines, độ nhiễu hạt ISO cao (Grain Noise), quầng mờ Vignette và độ tương phản gamma ban đêm. |
| **🔊 Web Audio API Synthesizer** | Không sử dụng tệp âm thanh MP3 nặng nề; hệ thống **tự tạo sóng âm thời gian thực** (Real-time Procedural Audio):<br/>• **Binaural Sub-bass Drone:** 2 bộ dao động Sawtooth (46Hz) và Sine (49.5Hz) lệch tần tạo tiếng rền u ám áp lực cao.<br/>• **Tape Hiss & Static Noise:** Bộ lọc dải thông (Bandpass Filter) mô phỏng nhiễu từ băng từ máy quay.<br/>• **Camera SFX:** Tiếng click cơ học và tiếng bíp hồng ngoại khi chuyển chế độ. |
| **⚡ Mô Phỏng Nhiễu Sóng & Sấm Chớp** | Hiệu ứng Glitch RGB đa tầng, rung lắc màn hình khi gặp từ trường ma quái và chu kỳ chớp điện thời gian thực (12–27 giây ngẫu nhiên). |
| **🔋 Quản Lý Pin & Ống Kính Zoom** | Mô phỏng sụt giảm pin đèn pin máy quay (chế độ Night Vision tiêu hao năng lượng nhanh hơn), kèm chức năng zoom quang học (1.0x – 3.5x). |
| **🌌 Canvas Spores & Dust Particles** | Hệ thống hạt bụi và bào tử độc hại trôi nổi đa tầng tương tác vật lý (đẩy nhẹ khi di chuyển chuột qua), đổi màu phát sáng theo chế độ nhìn đêm. |
| **🖱️ Dynamic Mouse Parallax** | Hình nền dinh thự u ám phản hồi góc nhìn chuột 3D tạo chiều sâu thị giác. |

---

## 🧟 TỔNG QUAN TỰA GAME: DEAD ISLAND SURVIVAL

### Cốt Truyện
Một hòn đảo nhiệt đới từng bị xóa tên khỏi hải đồ quốc tế sau thảm kịch rò rỉ mầm bệnh đột biến sinh học từ một tập đoàn thí nghiệm ngầm. Bạn vào vai người sống sót cuối cùng trôi dạt vào bờ biển, đối mặt với cánh cổng sắt rỉ sét của khu dinh thự biệt lập và mạng lưới đường hầm u tối. Với chiếc máy quay còn ít ỏi thời lượng pin cùng những vật dụng thô sơ tìm thấy trên đảo, bạn phải chiến đấu, giải mã tài liệu mật và tìm đường thoát thân.

### Hệ Thống Nhân Vật (Survivor Classes)

```
┌────────────────────────────────────────────────────────────────────────┐
│                      ĐỘI HÌNH SINH TỒN VIBIO                           │
├───────────────────┬───────────────────┬────────────────────────────────┤
│ Nhân Vật          │ Vai Trò           │ Kỹ Năng & Chỉ Số Đặc Biệt      │
├───────────────────┼───────────────────┼────────────────────────────────┤
│ Sam B             │ Trinh Sát & Đột Kích│ +40% sát thương cận chiến tay  │
│                   │                   │ không, phát hiện zombie từ xa. │
│                   │                   │ Tỷ lệ sống sót: 72%            │
├───────────────────┼───────────────────┼────────────────────────────────┤
│ Marcus            │ Cựu Binh Chiến Đấu│ +35% sát thương rìu & búa, khả │
│                   │                   │ năng chịu đau phá vây cực cao. │
│                   │                   │ Tỷ lệ sống sót: 82%            │
├───────────────────┼───────────────────┼────────────────────────────────┤
│ Elena             │ Kỹ Sư Cơ Khí      │ Chế tạo vũ khí từ phế liệu,    │
│                   │                   │ gia cố hàng rào phòng thủ x2.  │
│                   │                   │ Tỷ lệ sống sót: 74%            │
├───────────────────┼───────────────────┼────────────────────────────────┤
│ Daniel            │ Bác Sĩ Cấp Cứu    │ Điều chế huyết thanh kháng độc,│
│                   │                   │ hồi máu nhanh cho tổ đội Co-Op │
│                   │                   │ Tỷ lệ sống sót: 79%            │
└───────────────────┴───────────────────┴────────────────────────────────┘
```

### Kho Trang Bị & Vũ Khí Sinh Tồn

1. **🏏 Gậy Bóng Chày Dây Thép Gai** *(Cận Chiến Nặng)*: Sát thương 88/100, lực đập chí mạng, đập vỡ hộp sọ bầy xác sống.
2. **🪓 Rìu Cứu Hỏa Đột Kích** *(Chặt Chém)*: Sát thương 94/100, xuyên giáp cao, mở toang các cửa bị khóa chặt.
3. **💥 Súng Shotgun Cưa Nòng 'Nightmare'** *(Hỏa Lực Cận Chiến)*: Sát thương 99/100, độ giật cực lớn, cứu tinh khi bị dồn vào ngõ cụt.
4. **🏹 Nỏ Săn Bắn Giảm Thanh** *(Ám Sát Tầm Xa)*: Sát thương 78/100, hoàn toàn im lặng, hạ gục mục tiêu mà không đánh động bầy đàn.

### Cấu Hình Yêu Cầu (System Specs)

| Linh Kiện | Cấu Hình Tối Thiểu (1080p 60FPS) | Cấu Hình Đề Nghị (2K/4K Ray Tracing) |
| :--- | :--- | :--- |
| **Hệ điều hành** | Windows 10 / 11 (64-bit) | Windows 11 (64-bit) |
| **Bộ vi xử lý** | Intel Core i5-8400 / AMD Ryzen 5 2600 | Intel Core i7-13700K / AMD Ryzen 7 7800X3D |
| **RAM** | 8 GB RAM | 16 GB – 32 GB RAM DDR5 |
| **Card đồ họa** | NVIDIA GeForce GTX 1060 (6GB) / AMD RX 580 | NVIDIA GeForce RTX 4070 (12GB) / RX 7800 XT |
| **DirectX** | Phiên bản 12 | Phiên bản 12 Ultimate |
| **Lưu trữ** | 45 GB khả dụng (Khuyên dùng SSD) | 45 GB SSD NVMe M.2 tốc độ cao |

---

## 🏗️ KIẾN TRÚC KỸ THUẬT (ARCHITECTURE & TECH STACK)

```
                            [ Trình Duyệt Người Dùng ]
                                      │
            ┌─────────────────────────┴─────────────────────────┐
            ▼                                                   ▼
┌───────────────────────────────┐               ┌───────────────────────────────┐
│   Firebase Hosting (Static)   │               │   ASP.NET Core 10 (Dynamic)   │
│   vibiotechnology-dis.web.app │               │   https://localhost:7259      │
├───────────────────────────────┤               ├───────────────────────────────┤
│ • Standalone HTML/CSS/JS      │               │ • Razor Views & Controllers   │
│ • Firebase Analytics (v11)    │               │ • Anti-Forgery CSRF Token     │
│ • Client-side Beta Fallback   │               │ • Binary Range Download Engine│
│ • CDN Caching & Global Edge   │               │ • Dynamic ViewModels & Status │
└───────────────────────────────┘               └───────────────────────────────┘
                                      │
                                      ▼
                      ┌───────────────────────────────┐
                      │  Outlast Camcorder Engine     │
                      ├───────────────────────────────┤
                      │ • Web Audio Procedural Synth  │
                      │ • Night Vision Shader Layer   │
                      │ • HTML5 Canvas Particles 2D   │
                      │ • Responsive UI System (55KB) │
                      └───────────────────────────────┘
```

### Backend ASP.NET Core 10 MVC
- **Ngôn ngữ:** C# 13 / .NET 10.0 (`net10.0`)
- **Bộ điều khiển chính:** `Controllers/HomeController.cs`
  - Render dữ liệu dạng typed ViewModel (`HomeViewModel`).
  - Xử lý AJAX Form bảo mật với Anti-Forgery Token cho chiến dịch Closed Beta.
  - Phục vụ tệp nhị phân dung lượng lớn (`.exe`, `.7z`, `.msi`) thông qua cơ chế `PhysicalFile` với `enableRangeProcessing: true` cho phép tiếp tục tải khi đứt đoạn (Resume download).
- **Cấu hình MIME Types trong `Program.cs`:**
  - Hỗ trợ đầy đủ các định dạng bộ cài game chuyên dụng: `.exe`, `.msi`, `.zip`, `.7z`, `.rar`.

### Frontend & Horror HUD Camcorder Engine
- **Styling:** Vanilla CSS (`wwwroot/css/site.css` - hơn 55KB mã nguồn tối ưu hóa, không sử dụng framework cồng kềnh, phân chia rõ ràng design tokens và horror variables).
- **Typography:** Tích hợp bộ font kinh dị và công nghệ: `Outfit`, `VT323`, `Share Tech Mono`, `Creepster`, `Special Elite`.
- **Hiệu ứng & Logic:** `wwwroot/js/site.js` chứa toàn bộ máy trạng thái (Night vision, Audio context, Particle canvas, Parallax, Toast notification, Modal trailer).

### Hạ Tầng Firebase Hosting
- Tích hợp cấu hình qua `firebase.json` và `.firebaserc`.
- Hỗ trợ Single-Page rewrite rule dẫn về `index.html` trong `wwwroot`.
- Tích hợp Firebase SDK v11.3.1 (Firebase App & Firebase Analytics).

---

## 📁 CẤU TRÚC THƯ MỤC DỰ ÁN

```text
G:\VIBIO TECHNOLOGY/
├── .firebase/                       # Tệp tin tạm của Firebase CLI
├── .firebaserc                      # Cấu hình dự án Firebase (ID: vibiotechnology-dis)
├── firebase.json                    # Cấu hình rule hosting, rewrite và bỏ qua tệp
├── Program.cs                       # Điểm khởi chạy ứng dụng ASP.NET Core 10 & MIME types
├── VibioTechnology.csproj           # Cấu hình target framework .NET 10 & dependencies
├── appsettings.json                 # Cấu hình ứng dụng
├── appsettings.Development.json     # Cấu hình môi trường phát triển
├── CAPTION_FACEBOOK_DEAD_ISLAND.md  # Bộ kịch bản truyền thông mạng xã hội Facebook
├── Controllers/
│   └── HomeController.cs            # Controller điều hướng, xử lý đăng ký Beta & Download
├── Models/
│   ├── HomeViewModel.cs             # DTO & Models: Features, Weapons, SurvivorClasses, DevLogs
│   └── ErrorViewModel.cs            # Model xử lý thông báo lỗi hệ thống
├── Views/
│   ├── _ViewImports.cshtml          # Import namespace & TagHelpers toàn cục
│   ├── _ViewStart.cshtml            # Cấu hình layout mặc định
│   ├── Home/
│   │   ├── Index.cshtml             # Giao diện chính Dead Island Survival (Hero, Weapons, Form)
│   │   └── Privacy.cshtml           # Trang điều khoản bảo mật
│   └── Shared/
│       ├── _Layout.cshtml           # Layout chuẩn Outlast HUD (Night Vision, Audio, Modal)
│       ├── _Layout.cshtml.css       # Scoped CSS cho Layout
│       └── _ValidationScriptsPartial.cshtml
├── Properties/
│   └── launchSettings.json          # Cấu hình cổng chạy cục bộ (5052 HTTP, 7259 HTTPS)
├── wwwroot/                         # Thư mục tài nguyên công khai (Web Root)
│   ├── css/
│   │   └── site.css                 # Hệ thống giao diện kinh dị & hiệu ứng Camcorder HUD
│   ├── js/
│   │   └── site.js                  # Engine mô phỏng Outlast, Web Audio API & Canvas Particles
│   ├── images/
│   │   └── background.jpg           # Ảnh nền biệt thự kinh dị độ phân giải cao
│   ├── downloads/                   # Nơi chứa file cài đặt game (.exe, .7z) cho người dùng tải
│   ├── index.html                   # Bản giao diện tĩnh biên dịch cho Firebase Hosting
│   └── favicon.ico                  # Biểu tượng thương hiệu VIBIO
└── assets/                          # Tài nguyên đồ họa gốc
```

---

## 🚀 HƯỚNG DẪN CÀI ĐẶT & CHẠY MÔI TRƯỜNG CỤC BỘ

### Yêu Cầu Tiên Quyết
- Cài đặt **.NET 10 SDK** (hoặc .NET 9/8 có tương thích ngược). Kiểm tra bằng lệnh:
  ```bash
  dotnet --version
  ```
- Trình duyệt hiện đại hỗ trợ **Web Audio API** & **HTML5 Canvas** (Google Chrome, MS Edge, Firefox, Brave).

### Các Bước Khởi Chạy Ứng Dụng ASP.NET Core

1. **Mở thư mục dự án:**
   ```bash
   cd "g:\VIBIO TECHNOLOGY"
   ```

2. **Khôi phục các gói phụ thuộc (Restore dependencies):**
   ```bash
   dotnet restore
   ```

3. **Chạy ứng dụng:**
   ```bash
   dotnet run
   ```

4. **Truy cập trên trình duyệt:**
   - HTTPS: `https://localhost:7259`
   - HTTP: `http://localhost:5052`

*(Tùy chọn)* Đặt file cài đặt game vào thư mục `wwwroot/downloads/` (ví dụ `DeadIslandSurvival_Setup.exe` hoặc `.7z`) để kiểm tra tính năng tải trực tiếp qua endpoint `/download`.

---

## 🌐 HƯỚNG DẪN TRIỂN KHAI (DEPLOYMENT)

### Triển Khai Lên Firebase Hosting
Dự án đã được liên kết sẵn với dự án Firebase `vibiotechnology-dis`.

1. Cài đặt Firebase CLI (nếu chưa có):
   ```bash
   npm install -g firebase-tools
   ```
2. Đăng nhập tài khoản Firebase:
   ```bash
   firebase login
   ```
3. Triển khai thư mục tĩnh (`wwwroot`):
   ```bash
   firebase deploy --only hosting
   ```
Trang web sẽ lập tức hoạt động tại địa chỉ: `https://vibiotechnology-dis.web.app`

---

## 📡 TÀI LIỆU API & ĐIỂM CUỐI (ENDPOINTS)

### 1. `POST /Home/Subscribe`
Đăng ký nhận mã trải nghiệm Closed Beta cho người chơi mới.
- **Header:** Cần đính kèm Anti-Forgery Token trong trường hợp gọi từ View Razor.
- **Request Body (Form Data):**
  - `Email` (string, bắt buộc): Địa chỉ email nhận mã.
  - `Platform` (string): Nền tảng chơi (`PC`, `PS5`, `Xbox`, `Mobile`).
  - `JoinBeta` (bool): Đồng ý nhận tin tức thử nghiệm.
- **Response JSON:**
  ```json
  {
    "success": true,
    "message": "Đăng ký thành công! Mã Closed Beta độc quyền của bạn là: VIBIO-BETA-A1B2C3D4...",
    "code": "VIBIO-BETA-A1B2C3D4"
  }
  ```

### 2. `GET /Home/GetGameStatus`
Lấy thông tin trạng thái hoạt động máy chủ game theo thời gian thực.
- **Response JSON:**
  ```json
  {
    "serverTime": "2026-10-06 01:15:00 UTC",
    "onlineSurvivors": 169120,
    "serverStatus": "ONLINE - STABLE",
    "threatLevel": "EXTREME DANGER",
    "camcorderBattery": 88
  }
  ```

### 3. `GET /download?file={fileName}`
Tải bộ cài đặt game hoặc file nén cứu sinh từ thư mục lưu trữ `wwwroot/downloads/`. Hỗ trợ HTTP 206 Partial Content (tải đa luồng và tải tiếp).

---

## 🎮 BẢNG PHÍM TẮT TRẢI NGHIỆM HUD (HOTKEYS)

Khi đang duyệt website, người dùng có thể sử dụng các phím tắt nhanh mô phỏng máy quay:

| Phím Tắt | Chức Năng |
| :---: | :--- |
| <kbd>F</kbd> hoặc <kbd>N</kbd> | **Bật / Tắt Chế Độ Nhìn Đêm Night Vision** (Kèm SFX tiếng cơ học) |
| <kbd>+</kbd> hoặc <kbd>=</kbd> | **Phóng To Ống Kính (Zoom In)** (Tối đa 3.5x) |
| <kbd>-</kbd> | **Thu Nhỏ Ống Kính (Zoom Out)** (Tối thiểu 1.0x) |
| <kbd>G</kbd> | **Tạo Nhiễu Sóng Từ Trường (Static Glitch & Screen Shake)** |
| <kbd>M</kbd> | **Bật / Tắt Âm Thanh Không Gian Kinh Dị (Horror Drone Soundscape)** |
| <kbd>Esc</kbd> | **Đóng Cửa Sổ Teaser Trailer** |

---

## 🤝 LIÊN HỆ & ĐỘI NGŨ PHÁT TRIỂN

- **Studio:** **VIBIO TECHNOLOGY STUDIO**
- **Sản phẩm:** Dead Island Survival™
- **Trang chủ chính thức:** [https://vibiotechnology-dis.web.app](https://vibiotechnology-dis.web.app)
- **Tài liệu truyền thông Facebook:** Xem chi tiết tại [CAPTION_FACEBOOK_DEAD_ISLAND.md](file:///G:/VIBIO%20TECHNOLOGY/CAPTION_FACEBOOK_DEAD_ISLAND.md)
- **Email Hỗ Trợ:** contact@vibiotechnology.com / support@vibiotechnology-dis.web.app

---

<p align="center">
  <sub>© 2026 <strong>VIBIO TECHNOLOGY</strong>. Bảo lưu mọi quyền.<br/>
  DEAD ISLAND SURVIVAL™ là tài sản trí tuệ và thương hiệu đã đăng ký của VIBIO Technology.</sub>
</p>
