using Microsoft.EntityFrameworkCore;
using WolfX.Domain.Entities;

namespace WolfX.Infrastructure.Persistence;

public class WolfXDbContext(DbContextOptions<WolfXDbContext> options) : DbContext(options)
{
    public DbSet<Profile> Profiles => Set<Profile>();
    public DbSet<Experience> Experiences => Set<Experience>();
    public DbSet<Project> Projects => Set<Project>();
    public DbSet<ProjectImage> ProjectImages => Set<ProjectImage>();
    public DbSet<Skill> Skills => Set<Skill>();
    public DbSet<LearningItem> LearningItems => Set<LearningItem>();
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();
    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(WolfXDbContext).Assembly);
    }
}
