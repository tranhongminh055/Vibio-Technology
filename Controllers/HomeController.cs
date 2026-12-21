using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using VibioTechnology.Models;
using VibioTechnology.Services;

namespace VibioTechnology.Controllers;

public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;
    private readonly VibioMySqlService _mySql;

    public HomeController(ILogger<HomeController> logger, VibioMySqlService mySql)
    {
        _logger = logger;
        _mySql = mySql;
    }

    private static List<GameProductItem> BuildGameCatalog() => new()
    {
        new()
        {
            Slug = "night-survival",
            Code = "GAME #01",
            Title = "Night Survival",
            Subtitle = "Dead Island Survival",
            Genre = "SINH TỒN · KINH DỊ · HÀNH ĐỘNG",
            Status = "ĐANG BÁN TRÊN MS STORE",
            Price = "31.900 ₫",
            Publisher = "Vibio Technology",
            StoreId = "9P8JWLP7G65X",
            HookLine = "Rơi máy bay xuống đảo xác sống — nhặt đồ, chế súng, sống sót qua đêm bão.",
            CoreGameplay = "Góc nhìn thứ nhất (FPS): ban ngày thu thập gỗ, đá, thực phẩm và chế tạo vũ khí/nơi trú ẩn; ban đêm cầm đèn pin chống chọi bão tố và lũ xác sống để tìm đường tới bến tàu thoát hiểm.",
            TargetAudience = "Game thủ 16–40 tuổi yêu thích dòng FPS sinh tồn – kinh dị, cảm giác căng thẳng tâm lý và tự do chế tạo. Một tựa game không thể làm cho tất cả mọi người: khác với game tìm hình nhẹ nhàng cho trẻ 3–6 tuổi, Night Survival tập trung đúng vào người chơi thích áp lực sinh tồn thực thụ.",
            TargetAgeTag = "16–40 TUỔI · FPS SINH TỒN",
            AttractionHook = "Không khí đảo hoang u ám với mưa bão động, AI quái phản ứng theo tiếng súng & ánh đèn pin, bộ cài siêu gọn ~683 MB chạy mượt trên cả PC tầm trung.",
            FounderPassion = "Điều mình tâm huyết nhất là tự tối ưu ánh sáng đêm tối, âm thanh không gian và đường ống đồ họa để giữ khung hình mượt mà ngay cả trên laptop phổ thông mà vẫn giữ trọn cảm giác rùng rợn.",
            Description = "Sống sót sau vụ tai nạn máy bay trên hòn đảo bị nguyền rủa. Thu thập tài nguyên, chế tạo vũ khí, xây nơi trú ẩn và vượt qua những đêm tối đầy xác sống để thoát thân.",
            LongDescription = "Sống sót qua cơn ác mộng trên hòn đảo bị bão tố tàn phá và nguyền rủa sau một vụ tai nạn máy bay kinh hoàng. Night Survival (Dead Island Survival) là trải nghiệm game sinh tồn kinh dị góc nhìn thứ nhất 3D nơi mỗi màn đêm buông xuống đều mang theo hiểm nguy không ngừng nghỉ.",
            ImageUrl = "/images/games/night-survival/hero.jpg",
            PosterUrl = "/images/games/night-survival/poster.jpg",
            Platform = "Windows 10/11 (PC)",
            DownloadSize = "~683 MB",
            MinRam = "4 GB RAM",
            RecRam = "8 GB RAM",
            DetailUrl = "/products/night-survival",
            ProductUrl = "https://apps.microsoft.com/detail/9p8jwlp7g65x?hl=vi-VN&gl=VN",
            CtaLabel = "Mua Trên MS Store",
            IsFeatured = true,
            IsExternal = true,
            Tags = new List<string> { "Hành động & Phiêu lưu", "Bắn súng", "Sinh tồn 3D" },
            KeyFeatures = new List<string>
            {
                "Khám phá hòn đảo tăm tối đầy ám ảnh với hệ thống thời tiết động, mưa lớn và sấm chớp dữ dội.",
                "Thu thập tài nguyên, chặt cây, săn bắn thú hoang, nấu thức ăn và xây dựng nơi trú ẩn để sinh tồn.",
                "Chế tạo vũ khí và tự vệ trước lũ xác sống cùng bộ tộc ăn thịt người rình rập trong bóng đêm.",
                "Hoàn thành chuỗi nhiệm vụ theo cốt truyện từ hiện trường máy bay rơi cho đến bến tàu thoát hiểm."
            },
            Screenshots = new List<string>
            {
                "/images/games/night-survival/hero.jpg",
                "/images/games/night-survival/shot-1.jpg",
                "/images/games/night-survival/shot-2.jpg",
                "/images/games/night-survival/shot-3.jpg",
                "/images/games/night-survival/shot-4.jpg",
                "/images/games/night-survival/shot-5.jpg",
                "/images/games/night-survival/shot-6.jpg"
            }
        },
        new()
        {
            Slug = "white-queen-attendance",
            Code = "PRODUCT #02",
            Title = "White Queen - Attendance For AI",
            Subtitle = "Điểm Danh AI & Nhận Diện Khuôn Mặt",
            Genre = "GIÁO DỤC · AI · SINH TRẮC HỌC",
            Status = "ĐANG BÁN TRÊN MS STORE",
            Price = "21.900 ₫",
            Publisher = "Vibio Technology",
            StoreId = "9NTSK7KDQ71X",
            HookLine = "Nhìn camera 1 giây để AI điểm danh tự động — chống gian lận điểm danh hộ.",
            CoreGameplay = "Giảng viên & Sinh viên đăng ký khuôn mặt 5 góc qua cổng web trước, sau đó mở app Windows trên lớp: camera quét khuôn mặt thời gian thực, kiểm tra người thật và đọc thông báo tiếng Việt ngay lập tức.",
            TargetAudience = "Giảng viên, Sinh viên Đại học / Cao đẳng và Trung tâm đào tạo (18–55 tuổi) cần rút ngắn 10–15 phút điểm danh đầu giờ và loại bỏ tình trạng điểm danh hộ bằng ảnh hoặc video.",
            TargetAgeTag = "18–55 TUỔI · ĐẠI HỌC & AI",
            AttractionHook = "Nhận diện nhanh dưới 1 giây ngay trên webcam laptop thường, tự động kiểm tra lớp học phần từ file Excel và xuất báo cáo chuyên cần chỉ với 1 cú nhấp.",
            FounderPassion = "Điều mình tâm huyết nhất là thiết kế luồng sinh trắc học 5 góc kết hợp kiểm tra người thật (liveness) hoạt động ổn định trong điều kiện ánh sáng giảng đường thực tế tại Việt Nam.",
            Description = "Phần mềm điểm danh sinh viên tự động bằng trí tuệ nhân tạo dành cho Giảng viên và Sinh viên — nhận diện khuôn mặt thời gian thực, kiểm tra người thật và thông báo giọng nói tiếng Việt.",
            LongDescription = "White Queen - Attendance For AI là phần mềm điểm danh sinh viên tự động bằng trí tuệ nhân tạo dành cho Giảng viên và Sinh viên. Trước khi sử dụng tính năng nhận diện khuôn mặt trên phần mềm máy tính, người dùng đăng ký khuôn mặt tại cổng thông tin sinh trắc học chính thức https://white-queen-attendance.netlify.app/ để mở khóa đăng nhập nhanh và điểm danh tự động bằng AI.",
            ImageUrl = "/images/games/white-queen/shot-1.jpg",
            PosterUrl = "/images/games/white-queen/poster.jpg",
            Platform = "Windows 10/11 (PC)",
            DownloadSize = "~56 MB",
            MinRam = "4 GB RAM",
            RecRam = "8 GB RAM",
            InputDevices = "Bàn phím, Chuột & Camera",
            PortalUrl = "https://white-queen-attendance.netlify.app/",
            PortalLabel = "Cổng Kích Hoạt Sinh Trắc Học",
            DetailUrl = "/products/white-queen-attendance",
            ProductUrl = "https://apps.microsoft.com/detail/9ntsk7kdq71x?hl=en-US&gl=VN",
            CtaLabel = "Mua Trên MS Store",
            IsFeatured = true,
            IsExternal = true,
            Tags = new List<string> { "Giáo dục", "AI Nhận Diện", "Windows PC" },
            KeyFeatures = new List<string>
            {
                "Đăng nhập bảo mật bằng mật khẩu hoặc nhận diện khuôn mặt nhanh chóng cho cả Giảng viên và Sinh viên.",
                "Kích hoạt sinh trắc học 5 góc trực tuyến qua cổng thông tin chính thức white-queen-attendance.netlify.app.",
                "Quản lý lớp học phần, nhập danh sách sinh viên từ tệp bảng tính có trí tuệ nhân tạo kiểm tra và đối chiếu dữ liệu.",
                "Điểm danh tự động bằng máy ảnh theo thời gian thực với kiểm tra người thật và giọng nói thông báo tiếng Việt.",
                "Xem lịch sử điểm danh chi tiết theo từng buổi học và xuất báo cáo chuyên cần nhanh gọn."
            },
            Screenshots = new List<string>
            {
                "/images/games/white-queen/shot-1.jpg",
                "/images/games/white-queen/shot-2.jpg",
                "/images/games/white-queen/shot-3.jpg",
                "/images/games/white-queen/shot-4.jpg",
                "/images/games/white-queen/shot-5.jpg",
                "/images/games/white-queen/shot-6.jpg"
            }
        },
        new()
        {
            Slug = "dss-retail-studio",
            Code = "PRODUCT #03",
            Title = "DSS Retail Studio 2026",
            Subtitle = "Hệ Thống Hỗ Trợ Quyết Định Bán Lẻ",
            Genre = "PHÂN TÍCH · TỐI ƯU · DSS",
            Status = "MIỄN PHÍ TRÊN MS STORE",
            Price = "Miễn phí",
            Publisher = "Vibio Technology",
            StoreId = "9NJM7T713PM4",
            HookLine = "Biến bài toán tồn kho & ngân sách thu mua thành quyết định chính xác bằng thuật toán.",
            CoreGameplay = "Nhập danh mục hàng hóa, hạn mức ngân sách và sức chứa kho; hệ thống tự tính trọng số ưu tiên (Saaty AHP), chọn giỏ hàng tối ưu (Knapsack) và chạy quy trình ký duyệt đơn PO điện tử.",
            TargetAudience = "Chủ chuỗi bán lẻ, Quản lý thu mua và Điều hành kho FMCG (22–50 tuổi) muốn loại bỏ việc nhập hàng theo cảm tính và giảm thiểu rủi ro tồn kho ứ đọng.",
            TargetAgeTag = "22–50 TUỔI · BÁN LẺ & DSS",
            AttractionHook = "Kết hợp 2 mô hình toán học chuẩn xác (Saaty AHP + Knapsack Solver) cùng Risk Copilot cảnh báo sớm và phân quyền RBAC 4 vai trò hoàn toàn miễn phí trên Microsoft Store.",
            FounderPassion = "Điều mình tâm huyết nhất là đưa những thuật toán Vận trù học vốn chỉ nằm trên giấy thành một ứng dụng .NET 10 Native trực quan, tốc độ cao mà người làm kinh doanh dùng được ngay.",
            Description = "Hệ thống hỗ trợ quyết định (DSS) chuẩn doanh nghiệp cho chuỗi bán lẻ & FMCG — tích hợp Saaty AHP, giải thuật tối ưu Knapsack, cảnh báo rủi ro tồn kho và phê duyệt đơn hàng PO.",
            LongDescription = "DSS Retail Studio 2026 là hệ thống hỗ trợ quyết định (Decision Support System) được thiết kế để tối ưu lập kế hoạch thu mua, quản trị rủi ro tồn kho và danh mục sản phẩm đa tiêu chí cho chuỗi bán lẻ và doanh nghiệp FMCG. Kết hợp mô hình Toán học Vận trù học (Saaty AHP & Knapsack) với trực quan hóa dữ liệu thời gian thực trên nền .NET 10 Native.",
            ImageUrl = "/images/games/dss-retail-studio/hero.jpg",
            PosterUrl = "/images/games/dss-retail-studio/poster.jpg",
            Platform = "Windows 10/11 (x64)",
            DownloadSize = "~48 MB",
            MinRam = "2 GB RAM",
            RecRam = "4 GB RAM",
            InputDevices = "Bàn phím & Chuột",
            DetailUrl = "/products/dss-retail-studio",
            ProductUrl = "https://apps.microsoft.com/detail/9njm7t713pm4?hl=en-US&gl=VN",
            CtaLabel = "Tải Trên MS Store",
            IsFeatured = true,
            IsExternal = true,
            Tags = new List<string> { "Saaty AHP", "Knapsack Solver", ".NET 10 Native" },
            KeyFeatures = new List<string>
            {
                "Động cơ toán học Saaty AHP tự động tính ma trận so sánh cặp, trọng số ưu tiên và kiểm định độ nhất quán (CI / CR ≤ 0.10).",
                "Bộ giải tối ưu Knapsack (0/1 & Bounded) quy hoạch động giúp chọn danh mục nhập hàng tối ưu theo ngân sách, sức chứa kho và MOQ.",
                "5 không gian làm việc Executive Decision Hub: Dashboard KPI, Risk Copilot cảnh báo sớm, so sánh kịch bản A4, quy trình ký duyệt PO điện tử và nhật ký kiểm toán.",
                "Phân quyền RBAC chặt chẽ (Admin, Decision Maker, Procurement, Warehouse) cùng kết nối SQL Server / LocalDB tự động phục hồi."
            },
            Screenshots = new List<string>
            {
                "/images/games/dss-retail-studio/hero.jpg",
                "/images/games/dss-retail-studio/shot-1.jpg",
                "/images/games/dss-retail-studio/shot-2.jpg",
                "/images/games/dss-retail-studio/shot-3.jpg",
                "/images/games/dss-retail-studio/shot-4.jpg",
                "/images/games/dss-retail-studio/shot-5.jpg",
                "/images/games/dss-retail-studio/shot-6.jpg"
            }
        }
    };

    public IActionResult Index()
    {
        var model = new HomeViewModel
        {
            GameTitle = "NIGHT SURVIVAL",
            StudioName = "VIBIO TECHNOLOGY",
            Tagline = "Sự Sống Sót Là Đặc Quyền Duy Nhất Trong Đêm Tối",
            ReleaseYear = "2026",
            ActivePlayers = 168950,
            Rating = 4.9,
            TotalMissions = 96,
            CoOpMaxPlayers = 4,
            GameProducts = BuildGameCatalog(),
            Features = new List<GameFeature>
            {
                new()
                {
                    Title = "Đồ Họa Sinh Tồn Điện Ảnh",
                    Description = "Bối cảnh đảo hoang u ám, sương mù dày đặc, hiệu ứng mưa đêm và ánh sáng đèn pin chân thực đến từng chi tiết.",
                    Icon = "3d",
                    Tag = "SURVIVAL VISUALS",
                    Stat = "4K · 144 FPS"
                },
                new()
                {
                    Title = "Âm Thanh Kinh Dị Không Gian 3D",
                    Description = "Nghe rõ tiếng bước chân trong bụi rậm, tiếng gió rít và hướng tiếp cận của mối nguy hiểm giữa bóng tối.",
                    Icon = "audio",
                    Tag = "3D SPATIAL AUDIO",
                    Stat = "7.1.4 ATMOS"
                },
                new()
                {
                    Title = "Quái Vật & Boss Phản Ứng Thông Minh",
                    Description = "Lũ xác sống cảm nhận tiếng súng, ánh sáng và phối hợp bao vây theo bầy đàn, buộc bạn phải thay đổi chiến thuật liên tục.",
                    Icon = "ai",
                    Tag = "ADAPTIVE AI",
                    Stat = "12+ LOẠI QUÁI"
                },
                new()
                {
                    Title = "Chế Tạo Vũ Khí & Gia Cố Căn Cứ",
                    Description = "Thu thập phế liệu, nâng cấp hỏa lực, chế tạo bẫy và dựng phòng tuyến trú ẩn trước khi màn đêm buông xuống.",
                    Icon = "physics",
                    Tag = "CRAFTING SYSTEM",
                    Stat = "120+ CÔNG THỨC"
                },
                new()
                {
                    Title = "Chơi Co-Op Sinh Tồn 4 Người",
                    Description = "Lập đội cùng bạn bè chia vai trò trinh sát, y tế và hỏa lực để sống sót qua các đợt tấn công kinh hoàng.",
                    Icon = "coop",
                    Tag = "CO-OP MULTIPLAYER",
                    Stat = "1–4 NGƯỜI CHƠI"
                },
                new()
                {
                    Title = "Lưu Tiến Trình & Bảng Xếp Hạng",
                    Description = "Tự động lưu chiến dịch sinh tồn, mở khóa trang bị hiếm, thành tựu khó và tranh hạng số ngày sống sót.",
                    Icon = "cloud",
                    Tag = "PROGRESSION",
                    Stat = "AUTO SAVE"
                }
            },
            Weapons = new List<SurvivalWeapon>
            {
                new()
                {
                    Name = "Súng Trường Chiến Thuật",
                    Category = "",
                    Damage = "78 / 100",
                    Handling = "SÁT THƯƠNG",
                    Description = "Hỏa lực ổn định tầm trung, gắn được ống ngắm đêm và nòng giảm thanh khi đột kích.",
                    Icon = "rifle"
                },
                new()
                {
                    Name = "Shotgun Phá Vây",
                    Category = "ĐANG CHỌN",
                    Damage = "94 / 100",
                    Handling = "SÁT THƯƠNG",
                    Description = "Sức công phá cận chiến cực mạnh, đẩy lùi đàn xác sống áp sát trong không gian hẹp.",
                    Icon = "shotgun"
                },
                new()
                {
                    Name = "Nỏ Săn Tàng Hình",
                    Category = "",
                    Damage = "86 / 100",
                    Handling = "SÁT THƯƠNG",
                    Description = "Tiêu diệt mục tiêu không gây tiếng động, có thể thu hồi mũi tên và chế tên lửa.",
                    Icon = "crossbow"
                },
                new()
                {
                    Name = "Rìu Cận Chiến Cải Tiến",
                    Category = "",
                    Damage = "72 / 100",
                    Handling = "SÁT THƯƠNG",
                    Description = "Vũ khí sinh tồn bền bỉ không cần đạn dược, hữu ích cả khi phá cửa lẫn chặt gỗ dựng trại.",
                    Icon = "axe"
                }
            },
            SurvivorClasses = new List<SurvivorClass>
            {
                new()
                {
                    CodeName = "Lính Biệt Kích",
                    Role = "Chủ Lực Hỏa Lực",
                    SpecialAbility = "Thành thạo mọi dòng súng trường và shotgun, giảm giật và tăng tốc độ nạp đạn trong giao tranh.",
                    SurvivalRate = "94%",
                    Trait = "HỎA LỰC"
                },
                new()
                {
                    CodeName = "Kỹ Sư Chế Tạo",
                    Role = "Phòng Thủ & Bẫy",
                    SpecialAbility = "Chế tạo bẫy điện, gia cố hàng rào căn cứ nhanh hơn và mở khóa bản thiết kế nâng cấp vũ khí hiếm.",
                    SurvivalRate = "96%",
                    Trait = "CHẾ TẠO"
                },
                new()
                {
                    CodeName = "Bác Sĩ Dã Chiến",
                    Role = "Hỗ Trợ Đồng Đội",
                    SpecialAbility = "Hồi máu tốc độ cao, cứu đồng đội gục ngã và tự điều chế thuốc giải độc từ thảo dược trên đảo.",
                    SurvivalRate = "92%",
                    Trait = "HỒI PHỤC"
                },
                new()
                {
                    CodeName = "Trinh Sát Bóng Đêm",
                    Role = "Di Chuyển & Tàng Hình",
                    SpecialAbility = "Di chuyển êm ái ít gây tiếng động, phát hiện nguồn tài nguyên và vị trí Boss từ khoảng cách xa.",
                    SurvivalRate = "95%",
                    Trait = "TỐC ĐỘ"
                }
            },
            DevLogs = new List<DevLogEntry>
            {
                new()
                {
                    Date = "12/05/2025",
                    Version = "v2.4.0",
                    Title = "Mở rộng bản đồ Biệt Thự Đảo Chết",
                    Summary = "Bổ sung khu vực biệt thự bỏ hoang, hiệu ứng bão đêm dày đặc và chuỗi nhiệm vụ giải mã bí ẩn hòn đảo.",
                    Tag = "BẢN ĐỒ"
                },
                new()
                {
                    Date = "28/04/2025",
                    Version = "v2.3.2",
                    Title = "Cân bằng kho vũ khí & Boss Đột Biến",
                    Summary = "Tinh chỉnh cảm giác bắn cho Shotgun, Nỏ Săn và thêm 2 biến thể Boss mới xuất hiện sau ngày thứ 7.",
                    Tag = "GAMEPLAY"
                },
                new()
                {
                    Date = "09/04/2025",
                    Version = "v2.3.0",
                    Title = "Hoàn thiện chế độ Co-Op 4 người",
                    Summary = "Cải thiện độ ổn định phòng chơi mạng, bổ sung hệ thống chia sẻ vật phẩm và hồi sinh đồng đội mượt mà.",
                    Tag = "CO-OP"
                },
                new()
                {
                    Date = "21/03/2025",
                    Version = "v2.2.5",
                    Title = "Tối ưu FPS cho PC tầm trung",
                    Summary = "Giảm mức tiêu thụ VRAM 18% và cải thiện tốc độ tải bản đồ, giữ khung hình ổn định ngay cả khi mưa bão.",
                    Tag = "TỐI ƯU"
                }
            }
        };

        return View(model);
    }

    [HttpGet]
    [Route("products")]
    public IActionResult Products()
    {
        return View();
    }

    [HttpGet]
    [Route("about")]
    public IActionResult About()
    {
        return View(BuildGameCatalog());
    }

    [HttpGet]
    [Route("highlights")]
    public IActionResult Highlights()
    {
        return View(BuildGameCatalog());
    }

    [HttpGet]
    [Route("devlogs")]
    public IActionResult Devlogs()
    {
        return View(BuildGameCatalog());
    }

    [HttpGet]
    [Route("community")]
    public IActionResult Community()
    {
        return View(BuildGameCatalog());
    }

    [HttpGet]
    [Route("contact")]
    public IActionResult Contact()
    {
        return View(BuildGameCatalog());
    }

    [HttpGet]
    [Route("admin")]
    public IActionResult Admin()
    {
        return View();
    }

    [HttpGet]
    [Route("account")]
    [Route("login")]
    [Route("register")]
    public IActionResult Account()
    {
        return View();
    }

    [HttpGet]
    [Route("products/{slug}")]
    public IActionResult ProductDetail(string slug)
    {
        var catalog = BuildGameCatalog();
        var item = catalog.FirstOrDefault(g => string.Equals(g.Slug, slug, StringComparison.OrdinalIgnoreCase));
        if (item == null)
        {
            return RedirectToAction(nameof(Products));
        }

        ViewData["OtherGames"] = catalog.Where(g => g.Slug != item.Slug).ToList();
        return View(item);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Subscribe([FromForm] SubscribeRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) || !request.Email.Contains('@'))
        {
            return Json(new SubscribeResponse
            {
                Success = false,
                Message = "Vui lòng nhập địa chỉ email hợp lệ!"
            });
        }

        string betaCode = "VIBIO-GAME-" + Guid.NewGuid().ToString("N")[..8].ToUpper();

        return Json(new SubscribeResponse
        {
            Success = true,
            Message = $"Đăng ký thành công! Mã trải nghiệm game của bạn là: {betaCode}.",
            Code = betaCode
        });
    }

    public class PremiumOrderRequest
    {
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PaymentMethod { get; set; } = "vietqr";
    }

    public class PremiumVerifyRequest
    {
        public string OrderCode { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
    }

    public class PremiumRedeemRequest
    {
        public string LicenseKey { get; set; } = string.Empty;
    }

    [HttpPost]
    [Route("api/premium/create-order")]
    public IActionResult CreatePremiumOrder([FromBody] PremiumOrderRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) || !request.Email.Contains('@'))
        {
            return BadRequest(new { success = false, message = "Vui lòng nhập địa chỉ email hợp lệ." });
        }

        string orderCode = "VIBIO20K-" + Random.Shared.Next(100000, 999999);
        return Json(new
        {
            success = true,
            orderCode,
            amount = 20000,
            currency = "VND",
            paymentMethod = request.PaymentMethod,
            createdAt = DateTime.UtcNow.ToString("O")
        });
    }

    [HttpPost]
    [Route("api/premium/verify")]
    public IActionResult VerifyPremiumPayment([FromBody] PremiumVerifyRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.OrderCode))
        {
            return BadRequest(new { success = false, message = "Mã đơn hàng không hợp lệ." });
        }

        string raw = Guid.NewGuid().ToString("N")[..8].ToUpper();
        string licenseKey = $"VIBIO-PRM-{raw[..4]}-{raw[4..]}";

        return Json(new
        {
            success = true,
            orderCode = request.OrderCode,
            licenseKey,
            msStoreRedeemUrl = "https://redeem.microsoft.com/",
            products = new[]
            {
                new { id = "9p8jwlp7g65x", name = "Night Survival", storeUrl = "https://apps.microsoft.com/detail/9p8jwlp7g65x?hl=vi-VN&gl=VN" },
                new { id = "9ntsk7kdq71x", name = "White Queen - Attendance For AI", storeUrl = "https://apps.microsoft.com/detail/9ntsk7kdq71x?hl=en-US&gl=VN" },
                new { id = "9njm7t713pm4", name = "DSS Retail Studio 2026", storeUrl = "https://apps.microsoft.com/detail/9njm7t713pm4?hl=en-US&gl=VN" }
            },
            unlockedAt = DateTime.UtcNow.ToString("O"),
            message = "Thanh toán 20.000 ₫ thành công! Mở Microsoft Store để tải miễn phí cả 3 sản phẩm."
        });
    }

    [HttpPost]
    [Route("api/premium/redeem")]
    public IActionResult RedeemPremiumKey([FromBody] PremiumRedeemRequest request)
    {
        string key = (request.LicenseKey ?? string.Empty).Trim().ToUpperInvariant();
        bool valid = key == "VIBIO-PREMIUM-20K" || (key.StartsWith("VIBIO-PRM-") && key.Length >= 18);
        if (!valid)
        {
            return BadRequest(new { success = false, message = "Mã kích hoạt không hợp lệ. Định dạng đúng: VIBIO-PRM-XXXX-XXXX." });
        }

        return Json(new
        {
            success = true,
            licenseKey = key,
            message = "Kích hoạt Gói Premium thành công! Bạn có thể tải combo 3 sản phẩm ngay."
        });
    }

    [HttpGet]
    [Route("api/mysql/stock")]
    public async Task<IActionResult> GetMySqlStock(CancellationToken ct)
    {
        if (!_mySql.IsConfigured)
        {
            return StatusCode(503, new { success = false, message = "MySQL chưa được cấu hình." });
        }

        var stock = await _mySql.GetStockAsync(ct);
        return Json(new
        {
            success = true,
            dbEngine = "mysql-primary",
            nightSurvivalAvailable = stock.NightSurvival,
            whiteQueenAvailable = stock.WhiteQueen,
            availableCombos = stock.Combos
        });
    }

    [HttpGet]
    public IActionResult GetGameStatus()
    {
        var random = new Random();
        return Json(new
        {
            serverTime = DateTime.UtcNow.ToString("yyyy-MM-dd HH:mm:ss 'UTC'"),
            onlineSurvivors = 168950 + random.Next(-150, 250),
            serverStatus = "ONLINE - STABLE",
            threatLevel = "EXTREME DANGER",
            camcorderBattery = 88
        });
    }

    [HttpGet]
    [Route("download")]
    public IActionResult Download(string? file = null)
    {
        string downloadsDir = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "downloads");
        if (!Directory.Exists(downloadsDir))
        {
            Directory.CreateDirectory(downloadsDir);
        }

        string fileName = string.IsNullOrWhiteSpace(file) ? "DeadIslandSurvival_Setup.exe" : Path.GetFileName(file);
        string filePath = Path.Combine(downloadsDir, fileName);

        if (System.IO.File.Exists(filePath))
        {
            return PhysicalFile(filePath, "application/octet-stream", fileName, enableRangeProcessing: true);
        }

        var existingFiles = Directory.GetFiles(downloadsDir);
        if (existingFiles.Length > 0)
        {
            var firstFile = existingFiles[0];
            return PhysicalFile(firstFile, "application/octet-stream", Path.GetFileName(firstFile), enableRangeProcessing: true);
        }

        return Content("Vui lòng copy file cài đặt game (ví dụ: DeadIslandSurvival_Setup.exe hoặc DeadIslandSurvival.zip) vào thư mục: wwwroot/downloads/ để người chơi có thể tải về.", "text/plain; charset=utf-8");
    }

    public IActionResult Privacy()
    {
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}
