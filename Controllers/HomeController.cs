using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using VibioTechnology.Models;

namespace VibioTechnology.Controllers;

public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;

    public HomeController(ILogger<HomeController> logger)
    {
        _logger = logger;
    }

    public IActionResult Index()
    {
        var model = new HomeViewModel
        {
            GameTitle = "DEAD ISLAND SURVIVAL",
            StudioName = "VIBIO TECHNOLOGY",
            Tagline = "Sự Sống Sót Là Đặc Quyền Duy Nhất Trong Đêm Tối",
            ReleaseYear = "2026",
            ActivePlayers = 168950,
            Rating = 4.9,
            TotalMissions = 96,
            CoOpMaxPlayers = 4,
            Features = new List<GameFeature>
            {
                new()
                {
                    Title = "Đồ Họa Thế Hệ Mới",
                    Description = "Ray-tracing thời gian thực, ánh sáng toàn cục và vật liệu PBR chân thực đến từng chi tiết.",
                    Icon = "3d",
                    Tag = "REAL-TIME 3D",
                    Stat = "4K · 144 FPS"
                },
                new()
                {
                    Title = "Âm Thanh 3D Không Gian",
                    Description = "Âm thanh định vị theo vật thể, phản xạ môi trường động mang lại cảm giác đắm chìm tuyệt đối.",
                    Icon = "audio",
                    Tag = "SPATIAL AUDIO",
                    Stat = "7.1.4 ATMOS"
                },
                new()
                {
                    Title = "AI Thông Minh",
                    Description = "Thực thể tự học từ hành vi người dùng, thích nghi quy trình và đưa ra gợi ý thông minh theo ngữ cảnh.",
                    Icon = "ai",
                    Tag = "NEURAL AI",
                    Stat = "0.8ms INFERENCE"
                },
                new()
                {
                    Title = "Hệ Thống Tương Tác Vật Lý",
                    Description = "Mô phỏng vật liệu, kết cấu và chuyển động chính xác theo định luật vật lý cho mô hình số.",
                    Icon = "physics",
                    Tag = "PHYSICS ENGINE",
                    Stat = "240Hz PHYSICS"
                },
                new()
                {
                    Title = "Cộng Tác Đa Người Dùng",
                    Description = "Làm việc nhóm thời gian thực với đồng bộ trạng thái mượt mà trên mọi nền tảng.",
                    Icon = "coop",
                    Tag = "MULTIPLAYER",
                    Stat = "UP TO 16 USERS"
                },
                new()
                {
                    Title = "Bảo Mật & Đồng Bộ Cloud",
                    Description = "Mã hóa đầu cuối, lưu tiến trình trên đám mây và xác thực đa lớp bảo vệ tài khoản.",
                    Icon = "cloud",
                    Tag = "CLOUD SECURITY",
                    Stat = "AES-256 · E2E"
                }
            },
            Weapons = new List<SurvivalWeapon>
            {
                new()
                {
                    Name = "Cloud Hosting",
                    Category = "",
                    Damage = "72 / 100",
                    Handling = "HIỆU NĂNG",
                    Description = "Máy chủ ảo hóa hiệu năng cao với khả năng mở rộng linh hoạt.",
                    Icon = "cloud"
                },
                new()
                {
                    Name = "AI Platform",
                    Category = "ĐANG CHỌN",
                    Damage = "88 / 100",
                    Handling = "HIỆU NĂNG",
                    Description = "Huấn luyện, triển khai và tinh chỉnh mô hình AI doanh nghiệp.",
                    Icon = "ai"
                },
                new()
                {
                    Name = "Dev Tools",
                    Category = "",
                    Damage = "120 / 100",
                    Handling = "MODULE",
                    Description = "Bộ công cụ SDK, API và CI/CD để xây dựng ứng dụng nhanh hơn.",
                    Icon = "sdk"
                },
                new()
                {
                    Name = "Bảo Mật",
                    Category = "",
                    Damage = "66 / 100",
                    Handling = "BẢO VỆ",
                    Description = "Xác thực đa lớp, mã hóa và giám sát an ninh thời gian thực.",
                    Icon = "security"
                }
            },
            SurvivorClasses = new List<SurvivorClass>
            {
                new()
                {
                    CodeName = "Dead Island Survival",
                    Role = "Flagship Game IP",
                    SpecialAbility = "Tựa game sinh tồn thế giới mở ứng dụng toàn bộ sức mạnh của VIBIO 3D Engine & Swarm AI.",
                    SurvivalRate = "96%",
                    Trait = "Co-Op 4 Người"
                },
                new()
                {
                    CodeName = "Vibio Cloud Gateway",
                    Role = "Cloud Infrastructure",
                    SpecialAbility = "Cổng định tuyến thông minh tự động chọn node máy chủ gần nhất với độ trễ dưới 18ms.",
                    SurvivalRate = "99%",
                    Trait = "Auto-Scaling"
                },
                new()
                {
                    CodeName = "VIBIO Spatial Studio",
                    Role = "Audio & VFX Suite",
                    SpecialAbility = "Bộ công cụ thiết kế âm thanh không gian 3D và hiệu ứng hạt GPU trực quan.",
                    SurvivalRate = "94%",
                    Trait = "Real-time Preview"
                },
                new()
                {
                    CodeName = "VIBIO Telemetry Hub",
                    Role = "Analytics & Ops",
                    SpecialAbility = "Giám sát hiệu năng khung hình, băng thông và trạng thái máy chủ theo thời gian thực.",
                    SurvivalRate = "98%",
                    Trait = "Zero-Overhead"
                }
            },
            DevLogs = new List<DevLogEntry>
            {
                new()
                {
                    Date = "12/05/2025",
                    Version = "v2.4.0",
                    Title = "Nền tảng Vibio thế hệ mới",
                    Summary = "Kiến trúc mô-đun mới giúp tăng 22% hiệu năng xử lý và rút ngắn thời gian triển khai cho doanh nghiệp.",
                    Tag = "NỀN TẢNG"
                },
                new()
                {
                    Date = "28/04/2025",
                    Version = "v2.3.2",
                    Title = "Vibio AI: trợ lý tự học thích nghi",
                    Summary = "Mô hình mới học từ dữ liệu vận hành, tự động hóa quy trình và giảm độ trễ suy luận xuống 0.8ms.",
                    Tag = "AI"
                },
                new()
                {
                    Date = "09/04/2025",
                    Version = "v2.3.0",
                    Title = "Hạ tầng đám mây toàn cầu",
                    Summary = "Mở rộng thêm 6 trung tâm dữ liệu, độ trễ trung bình giảm còn dưới 18ms cho mọi khu vực.",
                    Tag = "CLOUD"
                },
                new()
                {
                    Date = "21/03/2025",
                    Version = "v2.2.5",
                    Title = "Tăng cường bảo mật dữ liệu",
                    Summary = "Mã hóa đầu cuối và xác thực đa lớp, giảm 15% tài nguyên cho các hệ thống quy mô lớn.",
                    Tag = "BẢO MẬT"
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

        string betaCode = "VIBIO-BETA-" + Guid.NewGuid().ToString("N")[..8].ToUpper();

        return Json(new SubscribeResponse
        {
            Success = true,
            Message = $"Đăng ký thành công! Mã Closed Beta độc quyền của bạn là: {betaCode}. VIBIO đã gửi email xác nhận cho bạn!",
            Code = betaCode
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

        // Check if any other installer or zip exists in downloads folder
        var existingFiles = Directory.GetFiles(downloadsDir);
        if (existingFiles.Length > 0)
        {
            var firstFile = existingFiles[0];
            return PhysicalFile(firstFile, "application/octet-stream", Path.GetFileName(firstFile), enableRangeProcessing: true);
        }

        // Return informative guide if file is not placed yet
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
