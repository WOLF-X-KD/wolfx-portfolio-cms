using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using WolfX.Domain.Entities;

namespace WolfX.Infrastructure.Persistence.Configurations;

public class ProfileConfiguration : IEntityTypeConfiguration<Profile>
{
    public void Configure(EntityTypeBuilder<Profile> builder)
    {
        builder.ToTable("profiles");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.BrandName).IsRequired().HasMaxLength(80);
        builder.Property(x => x.FullName).IsRequired().HasMaxLength(160);
        builder.Property(x => x.HeroTagline).IsRequired().HasMaxLength(200);
        builder.Property(x => x.FooterMotto).IsRequired().HasMaxLength(240);
        builder.Property(x => x.Bio).IsRequired().HasMaxLength(4000);
        builder.Property(x => x.TypingRoles).HasColumnType("text[]");
        builder.Property(x => x.Highlights).HasColumnType("text[]");
        builder.Property(x => x.ResumeUrl).HasMaxLength(500);

        builder.OwnsOne(x => x.SocialLinks, sl =>
        {
            sl.Property(s => s.GitHub).HasColumnName("social_github").HasMaxLength(300);
            sl.Property(s => s.LinkedIn).HasColumnName("social_linkedin").HasMaxLength(300);
            sl.Property(s => s.Twitter).HasColumnName("social_twitter").HasMaxLength(300);
            sl.Property(s => s.Facebook).HasColumnName("social_facebook").HasMaxLength(300);
            sl.Property(s => s.YouTube).HasColumnName("social_youtube").HasMaxLength(300);
            sl.Property(s => s.Email).HasColumnName("social_email").HasMaxLength(180);
            sl.Property(s => s.BuyMeACoffee).HasColumnName("social_buymeacoffee").HasMaxLength(300);
        });
    }
}

public class ExperienceConfiguration : IEntityTypeConfiguration<Experience>
{
    public void Configure(EntityTypeBuilder<Experience> builder)
    {
        builder.ToTable("experiences");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Company).IsRequired().HasMaxLength(160);
        builder.Property(x => x.Role).IsRequired().HasMaxLength(160);
        builder.Property(x => x.Period).IsRequired().HasMaxLength(80);
        builder.Property(x => x.Summary).IsRequired().HasMaxLength(2000);
        builder.Property(x => x.AreasOfInvolvement).HasColumnType("text[]");
        builder.Property(x => x.RelatedProjects).HasColumnType("text[]");
        builder.HasIndex(x => x.DisplayOrder);
    }
}

public class ProjectConfiguration : IEntityTypeConfiguration<Project>
{
    public void Configure(EntityTypeBuilder<Project> builder)
    {
        builder.ToTable("projects");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Title).IsRequired().HasMaxLength(160);
        builder.Property(x => x.Category).IsRequired().HasMaxLength(80);
        builder.Property(x => x.Description).IsRequired().HasMaxLength(2500);
        builder.Property(x => x.TechStack).HasColumnType("text[]");
        builder.Property(x => x.GitHubUrl).HasMaxLength(500);
        builder.Property(x => x.LiveUrl).HasMaxLength(500);
        builder.HasIndex(x => x.Category);
        builder.HasIndex(x => x.Featured);
        builder.HasIndex(x => x.DisplayOrder);

        builder.HasMany(x => x.Images)
            .WithOne(i => i.Project)
            .HasForeignKey(i => i.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}

public class ProjectImageConfiguration : IEntityTypeConfiguration<ProjectImage>
{
    public void Configure(EntityTypeBuilder<ProjectImage> builder)
    {
        builder.ToTable("project_images");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.FileName).IsRequired().HasMaxLength(255);
        builder.Property(x => x.ContentType).IsRequired().HasMaxLength(100);
        builder.Property(x => x.Data).IsRequired().HasColumnType("bytea");
        builder.Property(x => x.DisplayOrder).IsRequired();
        builder.HasIndex(x => new { x.ProjectId, x.DisplayOrder });
    }
}

public class SkillConfiguration : IEntityTypeConfiguration<Skill>
{
    public void Configure(EntityTypeBuilder<Skill> builder)
    {
        builder.ToTable("skills");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Name).IsRequired().HasMaxLength(100);
        builder.Property(x => x.Category).IsRequired().HasMaxLength(100);
        builder.HasIndex(x => new { x.Category, x.DisplayOrder });
    }
}

public class LearningItemConfiguration : IEntityTypeConfiguration<LearningItem>
{
    public void Configure(EntityTypeBuilder<LearningItem> builder)
    {
        builder.ToTable("learning_items");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Topic).IsRequired().HasMaxLength(100);
        builder.Property(x => x.Focus).IsRequired().HasMaxLength(300);
        builder.HasIndex(x => x.DisplayOrder);
    }
}

public class ContactMessageConfiguration : IEntityTypeConfiguration<ContactMessage>
{
    public void Configure(EntityTypeBuilder<ContactMessage> builder)
    {
        builder.ToTable("contact_messages");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.SenderName).IsRequired().HasMaxLength(120);
        builder.Property(x => x.SenderEmail).IsRequired().HasMaxLength(180);
        builder.Property(x => x.Subject).IsRequired().HasMaxLength(200);
        builder.Property(x => x.Message).IsRequired().HasMaxLength(4000);
        builder.HasIndex(x => x.CreatedAt);
        builder.HasIndex(x => x.IsRead);
    }
}

public class AdminUserConfiguration : IEntityTypeConfiguration<AdminUser>
{
    public void Configure(EntityTypeBuilder<AdminUser> builder)
    {
        builder.ToTable("admin_users");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Email).IsRequired().HasMaxLength(180);
        builder.HasIndex(x => x.Email).IsUnique();
        builder.Property(x => x.DisplayName).IsRequired().HasMaxLength(120);
        builder.Property(x => x.PasswordHash).IsRequired().HasMaxLength(500);
        builder.Property(x => x.Role).IsRequired().HasMaxLength(50);

        builder.HasMany(x => x.RefreshTokens)
            .WithOne(t => t.AdminUser)
            .HasForeignKey(t => t.AdminUserId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}

public class RefreshTokenConfiguration : IEntityTypeConfiguration<RefreshToken>
{
    public void Configure(EntityTypeBuilder<RefreshToken> builder)
    {
        builder.ToTable("refresh_tokens");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.TokenHash).IsRequired().HasMaxLength(128);
        builder.HasIndex(x => x.TokenHash).IsUnique();
        builder.Property(x => x.ReplacedByTokenHash).HasMaxLength(128);
    }
}
