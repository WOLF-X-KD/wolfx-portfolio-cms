using System.ComponentModel.DataAnnotations;

namespace WolfX.Application.DTOs;

public record SocialLinksDto(
    string GitHub,
    string LinkedIn,
    string Twitter,
    string Facebook,
    string YouTube,
    string Email,
    string BuyMeACoffee);

public record ProfileDto(
    Guid Id,
    string BrandName,
    string FullName,
    string HeroTagline,
    string FooterMotto,
    List<string> TypingRoles,
    string Bio,
    List<string> Highlights,
    SocialLinksDto SocialLinks,
    string? ResumeUrl = null);

public record UpdateProfileRequest(
    [Required, MaxLength(80)] string BrandName,
    [Required, MaxLength(160)] string FullName,
    [Required, MaxLength(200)] string HeroTagline,
    [Required, MaxLength(240)] string FooterMotto,
    List<string> TypingRoles,
    [Required, MaxLength(4000)] string Bio,
    List<string> Highlights,
    [Required] SocialLinksDto SocialLinks,
    [MaxLength(500)] string? ResumeUrl = null);

public record ExperienceDto(
    Guid Id,
    string Company,
    string Role,
    string Period,
    string Summary,
    List<string> AreasOfInvolvement,
    List<string> RelatedProjects,
    int DisplayOrder);

public record CreateExperienceRequest(
    [Required, MaxLength(160)] string Company,
    [Required, MaxLength(160)] string Role,
    [MaxLength(80)] string Period,
    [Required, MaxLength(2000)] string Summary,
    List<string> AreasOfInvolvement,
    List<string> RelatedProjects,
    int DisplayOrder);

public record UpdateExperienceRequest(
    [Required, MaxLength(160)] string Company,
    [Required, MaxLength(160)] string Role,
    [MaxLength(80)] string Period,
    [Required, MaxLength(2000)] string Summary,
    List<string> AreasOfInvolvement,
    List<string> RelatedProjects,
    int DisplayOrder);

public record ProjectImageDto(
    Guid Id,
    string Url,
    string FileName,
    int DisplayOrder);

public record ProjectImageMetadata(
    Guid Id,
    Guid ProjectId,
    string FileName,
    string ContentType,
    int DisplayOrder,
    DateTime CreatedAt);

public record UploadProjectImageInput(
    string FileName,
    string ContentType,
    byte[] Data);

public record ProjectImageBinary(
    Guid Id,
    Guid ProjectId,
    string FileName,
    string ContentType,
    byte[] Data);

public record ReorderProjectImagesRequest(
    [Required] List<Guid> ImageIds);

public record ProjectDto(
    Guid Id,
    string Title,
    string Category,
    string Description,
    List<string> TechStack,
    bool Featured,
    string? GitHubUrl,
    string? LiveUrl,
    int DisplayOrder,
    DateTime CreatedAt,
    List<ProjectImageDto> Images);

public record CreateProjectRequest(
    [Required, MaxLength(160)] string Title,
    [Required, MaxLength(80)] string Category,
    [Required, MaxLength(2500)] string Description,
    List<string> TechStack,
    bool Featured,
    [MaxLength(500)] string? GitHubUrl,
    [MaxLength(500)] string? LiveUrl,
    int DisplayOrder);

public record UpdateProjectRequest(
    [Required, MaxLength(160)] string Title,
    [Required, MaxLength(80)] string Category,
    [Required, MaxLength(2500)] string Description,
    List<string> TechStack,
    bool Featured,
    [MaxLength(500)] string? GitHubUrl,
    [MaxLength(500)] string? LiveUrl,
    int DisplayOrder);

public record SkillDto(
    Guid Id,
    string Name,
    string Category,
    int DisplayOrder);

public record SkillCategoryDto(
    string Category,
    List<SkillDto> Skills);

public record CreateSkillRequest(
    [Required, MaxLength(100)] string Name,
    [Required, MaxLength(100)] string Category,
    int DisplayOrder);

public record UpdateSkillRequest(
    [Required, MaxLength(100)] string Name,
    [Required, MaxLength(100)] string Category,
    int DisplayOrder);

public record LearningItemDto(
    Guid Id,
    string Topic,
    string Focus,
    int DisplayOrder);

public record PortfolioAggregateDto(
    ProfileDto Profile,
    List<ExperienceDto> Experiences,
    List<ProjectDto> FeaturedProjects,
    List<SkillCategoryDto> SkillCategories,
    List<LearningItemDto> LearningJourney);

public record CreateContactMessageRequest(
    [Required, MinLength(2), MaxLength(120)] string SenderName,
    [Required, EmailAddress, MaxLength(180)] string SenderEmail,
    [Required, MinLength(2), MaxLength(200)] string Subject,
    [Required, MinLength(10), MaxLength(4000)] string Message);

public record ContactMessageDto(
    Guid Id,
    string SenderName,
    string SenderEmail,
    string Subject,
    string Message,
    bool IsRead,
    DateTime CreatedAt);

public record ContactSubmissionResponse(
    Guid Id,
    string Message,
    DateTime CreatedAt);

public record UpdateReadStatusRequest(bool IsRead);

public record LoginRequest(
    [Required, EmailAddress] string Email,
    [Required, MinLength(6)] string Password);

public record AdminUserDto(
    Guid Id,
    string Email,
    string DisplayName,
    string Role);

public record AuthResponse(
    string AccessToken,
    DateTime ExpiresAt,
    AdminUserDto User);

public record AuthResult(
    AuthResponse Response,
    string RefreshToken,
    DateTime RefreshTokenExpiresAt);

public record CreateLearningItemRequest(
    [Required, MaxLength(100)] string Topic,
    [Required, MaxLength(300)] string Focus,
    int DisplayOrder);

public record UpdateLearningItemRequest(
    [Required, MaxLength(100)] string Topic,
    [Required, MaxLength(300)] string Focus,
    int DisplayOrder);
