namespace WolfX.Domain.Entities;

public class SocialLinks
{
    public string GitHub { get; set; } = string.Empty;
    public string LinkedIn { get; set; } = string.Empty;
    public string Twitter { get; set; } = string.Empty;
    public string Facebook { get; set; } = string.Empty;
    public string YouTube { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string BuyMeACoffee { get; set; } = string.Empty;
}

public class Profile
{
    public Guid Id { get; set; }
    public string BrandName { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string HeroTagline { get; set; } = string.Empty;
    public string FooterMotto { get; set; } = string.Empty;
    public List<string> TypingRoles { get; set; } = [];
    public string Bio { get; set; } = string.Empty;
    public List<string> Highlights { get; set; } = [];
    public string? ResumeUrl { get; set; }
    public SocialLinks SocialLinks { get; set; } = new();
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
