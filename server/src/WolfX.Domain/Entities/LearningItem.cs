namespace WolfX.Domain.Entities;

public class LearningItem
{
    public Guid Id { get; set; }
    public string Topic { get; set; } = string.Empty;
    public string Focus { get; set; } = string.Empty;
    public int DisplayOrder { get; set; }
}
