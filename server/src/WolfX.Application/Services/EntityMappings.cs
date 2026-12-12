using WolfX.Application.DTOs;
using WolfX.Domain.Entities;

namespace WolfX.Application.Services;

internal static class EntityMappings
{
    public static ProfileDto ToDto(this Profile profile) =>
        new(
            profile.Id,
            profile.BrandName,
            profile.FullName,
            profile.HeroTagline,
            profile.FooterMotto,
            profile.TypingRoles,
            profile.Bio,
            profile.Highlights,
            new SocialLinksDto(
                profile.SocialLinks.GitHub,
                profile.SocialLinks.LinkedIn,
                profile.SocialLinks.Twitter,
                profile.SocialLinks.Facebook,
                profile.SocialLinks.YouTube,
                profile.SocialLinks.Email,
                profile.SocialLinks.BuyMeACoffee),
            profile.ResumeUrl);

    public static ExperienceDto ToDto(this Experience exp) =>
        new(
            exp.Id,
            exp.Company,
            exp.Role,
            exp.Period,
            exp.Summary,
            exp.AreasOfInvolvement,
            exp.RelatedProjects,
            exp.DisplayOrder);

    public static ProjectImageDto ToDto(this ProjectImageMetadata image) =>
        new(
            image.Id,
            $"/api/v1/projects/{image.ProjectId}/images/{image.Id}",
            image.FileName,
            image.DisplayOrder);

    public static ProjectDto ToDto(this Project project, List<ProjectImageDto>? images = null) =>
        new(
            project.Id,
            project.Title,
            project.Category,
            project.Description,
            project.TechStack,
            project.Featured,
            project.GitHubUrl,
            project.LiveUrl,
            project.DisplayOrder,
            project.CreatedAt,
            images ?? []);

    public static SkillDto ToDto(this Skill skill) =>
        new(skill.Id, skill.Name, skill.Category, skill.DisplayOrder);

    public static LearningItemDto ToDto(this LearningItem item) =>
        new(item.Id, item.Topic, item.Focus, item.DisplayOrder);

    public static ContactMessageDto ToDto(this ContactMessage msg) =>
        new(
            msg.Id,
            msg.SenderName,
            msg.SenderEmail,
            msg.Subject,
            msg.Message,
            msg.IsRead,
            msg.CreatedAt);

    public static AdminUserDto ToDto(this AdminUser user) =>
        new(user.Id, user.Email, user.DisplayName, user.Role);
}
