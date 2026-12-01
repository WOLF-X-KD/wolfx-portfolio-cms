namespace WolfX.Domain.Entities;

public class Experience
{
    public Guid Id { get; set; }
    public string Company { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string Period { get; set; } = "Current";
    public string Summary { get; set; } = string.Empty;
    public List<string> AreasOfInvolvement { get; set; } = [];
    public List<string> RelatedProjects { get; set; } = [];
    public int DisplayOrder { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
