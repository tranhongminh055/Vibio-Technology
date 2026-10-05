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
                    Title = "Chiến Đấu Cận Chiến Khốc Liệt",
                    Description = "Hệ thống combat đa dạng với hàng trăm loại vũ khí tự chế từ đồ vật trên đảo. Mỗi cú đánh đều mang tính sống còn.",
                    Icon = "⚔️",
                    Tag = "MELEE COMBAT",
                    Stat = "200+ Vũ Khí"
                },
                new()
                {
                    Title = "Hệ Thống Thể Chất & Hoảng Loạn",
                    Description = "Nhịp tim tăng tốc khi bị truy đuổi, tiếng thở dốc làm mờ ống kính, tạo cảm giác kinh hoàng ngột ngạt chân thực tối đa.",
                    Icon = "🫀",
                    Tag = "PSYCHOLOGICAL",
                    Stat = "180+ BPM Stress"
                },
                new()
                {
                    Title = "Môi Trường Mở Đảo Chết Chóc",
                    Description = "Khám phá biệt thự hoang tàn, đường hầm bí mật dưới lòng đất và rừng sương mù độc hại phủ kín tàn tích.",
                    Icon = "🏚️",
                    Tag = "OPEN WORLD",
                    Stat = "36 km² Khám Phá"
                },
                new()
                {
                    Title = "Zombie AI Biến Dị Cấp Cao",
                    Description = "Kẻ thù có thính giác siêu nhạy, khả năng phối hợp săn mồi và biến đổi hành vi theo chu kỳ ngày đêm trên đảo.",
                    Icon = "🧟",
                    Tag = "DYNAMIC AI",
                    Stat = "12 Chủng Loại"
                },
                new()
                {
                    Title = "Chế Tạo & Nâng Cấp Tự Do",
                    Description = "Tận dụng mọi phế liệu từ hòn đảo để chế tạo vũ khí cận chiến, bẫy rập, thuốc hồi phục và nâng cấp trang bị sinh tồn.",
                    Icon = "⚙️",
                    Tag = "CRAFTING",
                    Stat = "150+ Công Thức"
                },
                new()
                {
                    Title = "Co-op 4 Người Cùng Sinh Tồn",
                    Description = "Kề vai sát cánh cùng đồng đội, phân chia vũ khí và tài nguyên cứu thương trong các chiến dịch sinh tồn trên đảo.",
                    Icon = "👥",
                    Tag = "CO-OP MULTIPLAYER",
                    Stat = "4 Người Chơi"
                }
            },
            Weapons = new List<SurvivalWeapon>
            {
                new()
                {
                    Name = "Gậy Bóng Chày Dây Thép Gai",
                    Category = "Cận Chiến Nặng",
                    Damage = "88 / 100",
                    Handling = "Lực Đập Chí Mạng",
                    Description = "Vũ khí thô sơ nhưng cực kỳ hiệu quả để đập nát hộp sọ của những kẻ biến dị.",
                    Icon = "🏏"
                },
                new()
                {
                    Name = "Rìu Cứu Hỏa Đột Kích",
                    Category = "Chặt Chém",
                    Damage = "94 / 100",
                    Handling = "Xuyên Giáp Cao",
                    Description = "Cắt đứt gân cốt và mở toang những cánh cửa bị khóa kín trong khu nhà hoang.",
                    Icon = "🪓"
                },
                new()
                {
                    Name = "Súng Shotgun Cưa Nòng 'Nightmare'",
                    Category = "Hỏa Lực Cận Chiến",
                    Damage = "99 / 100",
                    Handling = "Độ Giật Lớn",
                    Description = "Âm thanh cực lớn sẽ thu hút cả đàn zombie, nhưng là vị cứu tinh khi bị dồn vào ngõ cụt.",
                    Icon = "💥"
                },
                new()
                {
                    Name = "Nỏ Săn Bắn Giảm Thanh",
                    Category = "Ám Sát Tầm Xa",
                    Damage = "78 / 100",
                    Handling = "Hoàn Toàn Im Lặng",
                    Description = "Tiêu diệt mục tiêu trong bóng đêm mà không làm lộ vị trí của bạn.",
                    Icon = "🏹"
                }
            },
            SurvivorClasses = new List<SurvivorClass>
            {
                new()
                {
                    CodeName = "Trinh Sát Đảo Hoang (Sam B)",
                    Role = "Trinh Sát & Tấn Công",
                    SpecialAbility = "Tăng 40% sát thương tay không, phát hiện zombie từ khoảng cách xa.",
                    SurvivalRate = "72%",
                    Trait = "Tốc độ chạy bền bỉ"
                },
                new()
                {
                    CodeName = "Cựu Binh Đặc Nhiệm (Marcus)",
                    Role = "Chiến Đấu & Đột Kích",
                    SpecialAbility = "Sức sát thương cận chiến +35%, khả năng chịu đau vượt trội khi bị vây ép.",
                    SurvivalRate = "82%",
                    Trait = "Phá vây điêu luyện"
                },
                new()
                {
                    CodeName = "Kỹ Sư Cơ Khí (Elena)",
                    Role = "Chế Tạo & Phòng Thủ",
                    SpecialAbility = "Chế tạo vũ khí đặc biệt từ phế liệu trên đảo, sửa chữa rào chắn nhanh gấp đôi.",
                    SurvivalRate = "74%",
                    Trait = "Khéo léo & sáng tạo"
                },
                new()
                {
                    CodeName = "Bác Sĩ Cấp Cứu (Daniel)",
                    Role = "Hỗ Trợ & Trị Liệu",
                    SpecialAbility = "Chế tạo huyết thanh giải độc zombie và hồi máu tức thì cho đồng đội.",
                    SurvivalRate = "79%",
                    Trait = "Tinh thần thép"
                }
            },
            DevLogs = new List<DevLogEntry>
            {
                new()
                {
                    Date = "05/10/2026",
                    Version = "v1.4.2",
                    Title = "Cập nhật Đồ Họa Ray Tracing & Hệ Thống Thời Tiết Động 3D",
                    Summary = "Tối ưu hóa ánh sáng thể tích, nâng cấp hệ thống thời tiết động và hiệu ứng sương mù trên đảo.",
                    Tag = "GRAPHICS UPDATE"
                },
                new()
                {
                    Date = "28/09/2026",
                    Version = "v1.4.0",
                    Title = "Khu Vực Mới: Tầng Hầm Bệnh Viện Tâm Thần Đảo Tử Thần",
                    Summary = "Mở rộng 12 phòng giam bí mật với hệ thống câu đố áp lực cao và các sinh vật biến dị nguy hiểm mới.",
                    Tag = "NEW ZONE"
                },
                new()
                {
                    Date = "15/09/2026",
                    Version = "v1.3.8",
                    Title = "Cân Bằng Gameplay Co-Op & Cải Thiện Zombie Horde AI",
                    Summary = "Nâng cao độ thông minh của bầy đàn zombie, phản ứng nhanh hơn với tiếng bước chân và ánh đèn pin.",
                    Tag = "AI & BALANCE"
                }
            }
        };

        return View(model);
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
