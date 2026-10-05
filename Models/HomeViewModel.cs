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
