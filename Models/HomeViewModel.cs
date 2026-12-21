using System.Collections.Generic;

namespace VibioTechnology.Models;

public class GameFeature
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public string Tag { get; set; } = string.Empty;
    public string Stat { get; set; } = string.Empty;
}

public class SurvivalWeapon
{
    public string Name { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Damage { get; set; } = string.Empty;
    public string Handling { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
}

public class SurvivorClass
{
    public string CodeName { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string SpecialAbility { get; set; } = string.Empty;
    public string SurvivalRate { get; set; } = string.Empty;
    public string Trait { get; set; } = string.Empty;
}

public class DevLogEntry
{
    public string Date { get; set; } = string.Empty;
    public string Version { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public string Tag { get; set; } = string.Empty;
}

public class GameProductItem
{
    public string Slug { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Subtitle { get; set; } = string.Empty;
    public string Genre { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public string Price { get; set; } = string.Empty;
    public string Publisher { get; set; } = "Vibio Technology";
    public string StoreId { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string LongDescription { get; set; } = string.Empty;
    public string HookLine { get; set; } = string.Empty;
    public string CoreGameplay { get; set; } = string.Empty;
    public string TargetAudience { get; set; } = string.Empty;
    public string TargetAgeTag { get; set; } = string.Empty;
    public string AttractionHook { get; set; } = string.Empty;
    public string FounderPassion { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public string PosterUrl { get; set; } = string.Empty;
    public string Platform { get; set; } = string.Empty;
    public string DownloadSize { get; set; } = string.Empty;
    public string MinRam { get; set; } = "4 GB RAM";
    public string RecRam { get; set; } = "8 GB RAM";
    public string InputDevices { get; set; } = "Bàn phím & Chuột";
    public string PortalUrl { get; set; } = string.Empty;
    public string PortalLabel { get; set; } = string.Empty;
    public string DetailUrl { get; set; } = string.Empty;
    public string ProductUrl { get; set; } = string.Empty;
    public string CtaLabel { get; set; } = "Mua Trên MS Store";
    public bool IsFeatured { get; set; }
    public bool IsExternal { get; set; }
    public List<string> Tags { get; set; } = new();
    public List<string> KeyFeatures { get; set; } = new();
    public List<string> Screenshots { get; set; } = new();
}

public class HomeViewModel
{
    public string GameTitle { get; set; } = "DEAD ISLAND SURVIVAL";
    public string StudioName { get; set; } = "VIBIO TECHNOLOGY";
    public string Tagline { get; set; } = "Cơn Ác Mộng Sinh Tồn Đỉnh Cao Hậu Tận Thế";
    public string ReleaseYear { get; set; } = "2026";
    public int ActivePlayers { get; set; } = 158420;
    public double Rating { get; set; } = 4.9;
    public int TotalMissions { get; set; } = 84;
    public int CoOpMaxPlayers { get; set; } = 4;

    public List<GameProductItem> GameProducts { get; set; } = new();
    public List<GameFeature> Features { get; set; } = new();
    public List<SurvivalWeapon> Weapons { get; set; } = new();
    public List<SurvivorClass> SurvivorClasses { get; set; } = new();
    public List<DevLogEntry> DevLogs { get; set; } = new();
}

public class SubscribeRequest
{
    public string Email { get; set; } = string.Empty;
    public string Platform { get; set; } = "PC";
    public bool JoinBeta { get; set; } = true;
}

public class SubscribeResponse
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public string? Code { get; set; }
}
