using Microsoft.EntityFrameworkCore;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Entities;
using WolfX.Infrastructure.Persistence;

namespace WolfX.Infrastructure.Repositories;

public sealed class PortfolioRepository(WolfXDbContext context) : IPortfolioRepository
{
    public Task<Profile?> GetProfileAsync(CancellationToken ct = default) =>
        context.Profiles.AsNoTracking().FirstOrDefaultAsync(ct);

    public Task<Profile?> GetProfileForUpdateAsync(CancellationToken ct = default) =>
        context.Profiles.FirstOrDefaultAsync(ct);

    public async Task UpdateProfileAsync(Profile profile, CancellationToken ct = default)
    {
        context.Profiles.Update(profile);
        await context.SaveChangesAsync(ct);
    }

    public Task<List<LearningItem>> GetLearningItemsAsync(CancellationToken ct = default) =>
        context.LearningItems.AsNoTracking().OrderBy(x => x.DisplayOrder).ToListAsync(ct);

    public Task<LearningItem?> GetLearningItemByIdAsync(Guid id, CancellationToken ct = default) =>
        context.LearningItems.FirstOrDefaultAsync(x => x.Id == id, ct);

    public async Task<LearningItem> AddLearningItemAsync(LearningItem item, CancellationToken ct = default)
    {
        await context.LearningItems.AddAsync(item, ct);
        await context.SaveChangesAsync(ct);
        return item;
    }

    public async Task UpdateLearningItemAsync(LearningItem item, CancellationToken ct = default)
    {
        context.LearningItems.Update(item);
        await context.SaveChangesAsync(ct);
    }

    public async Task DeleteLearningItemAsync(LearningItem item, CancellationToken ct = default)
    {
        context.LearningItems.Remove(item);
        await context.SaveChangesAsync(ct);
    }
}

public sealed class ProjectRepository(WolfXDbContext context) : IProjectRepository
{
    public async Task<List<Project>> GetAllAsync(
        string? category = null,
        string? tech = null,
        bool? featuredOnly = null,
        CancellationToken ct = default)
    {
        var query = context.Projects.AsNoTracking().AsQueryable();

        if (featuredOnly == true)
        {
            query = query.Where(p => p.Featured);
        }

        if (!string.IsNullOrWhiteSpace(category) && !category.Equals("All", StringComparison.OrdinalIgnoreCase))
        {
            var normalizedCat = category.Trim().ToLower();
            query = query.Where(p => p.Category.ToLower() == normalizedCat);
        }

        var list = await query
            .OrderBy(p => p.DisplayOrder)
            .ThenByDescending(p => p.CreatedAt)
            .ToListAsync(ct);

        if (!string.IsNullOrWhiteSpace(tech))
        {
            var normalizedTech = tech.Trim();
            list = list
                .Where(p => p.TechStack.Any(t => t.Equals(normalizedTech, StringComparison.OrdinalIgnoreCase)))
                .ToList();
        }

        return list;
    }

    public Task<Project?> GetByIdAsync(Guid id, CancellationToken ct = default) =>
        context.Projects.FirstOrDefaultAsync(p => p.Id == id, ct);

    public Task<bool> ExistsAsync(Guid id, CancellationToken ct = default) =>
        context.Projects.AnyAsync(p => p.Id == id, ct);

    public async Task<Project> AddAsync(Project project, CancellationToken ct = default)
    {
        await context.Projects.AddAsync(project, ct);
        await context.SaveChangesAsync(ct);
        return project;
    }

    public async Task UpdateAsync(Project project, CancellationToken ct = default)
    {
        context.Projects.Update(project);
        await context.SaveChangesAsync(ct);
    }

    public async Task DeleteAsync(Project project, CancellationToken ct = default)
    {
        context.Projects.Remove(project);
        await context.SaveChangesAsync(ct);
    }

    public async Task<Dictionary<Guid, List<ProjectImageMetadata>>> GetImageMetadataByProjectIdsAsync(
        IEnumerable<Guid> projectIds,
        CancellationToken ct = default)
    {
        var idList = projectIds.Distinct().ToList();
        if (idList.Count == 0)
        {
            return [];
        }

        var items = await context.ProjectImages
            .AsNoTracking()
            .Where(img => idList.Contains(img.ProjectId))
            .OrderBy(img => img.DisplayOrder)
            .ThenBy(img => img.CreatedAt)
            .Select(img => new ProjectImageMetadata(
                img.Id,
                img.ProjectId,
                img.FileName,
                img.ContentType,
                img.DisplayOrder,
                img.CreatedAt))
            .ToListAsync(ct);

        return items
            .GroupBy(img => img.ProjectId)
            .ToDictionary(g => g.Key, g => g.ToList());
    }

    public Task<ProjectImageBinary?> GetImageBinaryAsync(Guid projectId, Guid imageId, CancellationToken ct = default) =>
        context.ProjectImages
            .AsNoTracking()
            .Where(img => img.ProjectId == projectId && img.Id == imageId)
            .Select(img => new ProjectImageBinary(
                img.Id,
                img.ProjectId,
                img.FileName,
                img.ContentType,
                img.Data))
            .FirstOrDefaultAsync(ct);

    public Task<int> GetImageCountAsync(Guid projectId, CancellationToken ct = default) =>
        context.ProjectImages.CountAsync(img => img.ProjectId == projectId, ct);

    public async Task<int> GetMaxImageOrderAsync(Guid projectId, CancellationToken ct = default)
    {
        var maxOrder = await context.ProjectImages
            .Where(img => img.ProjectId == projectId)
            .MaxAsync(img => (int?)img.DisplayOrder, ct);
        return maxOrder ?? 0;
    }

    public async Task AddImagesAsync(List<ProjectImage> images, CancellationToken ct = default)
    {
        await context.ProjectImages.AddRangeAsync(images, ct);
        await context.SaveChangesAsync(ct);
    }

    public async Task ReorderImagesAsync(
        Guid projectId,
        IReadOnlyList<(Guid ImageId, int DisplayOrder)> newOrders,
        CancellationToken ct = default)
    {
        await using var transaction = await context.Database.BeginTransactionAsync(ct);
        foreach (var (imageId, displayOrder) in newOrders)
        {
            await context.ProjectImages
                .Where(img => img.ProjectId == projectId && img.Id == imageId)
                .ExecuteUpdateAsync(setters => setters.SetProperty(img => img.DisplayOrder, displayOrder), ct);
        }
        await transaction.CommitAsync(ct);
    }

    public async Task<bool> DeleteImageAsync(Guid projectId, Guid imageId, CancellationToken ct = default)
    {
        var deletedRows = await context.ProjectImages
            .Where(img => img.ProjectId == projectId && img.Id == imageId)
            .ExecuteDeleteAsync(ct);
        return deletedRows > 0;
    }
}

public sealed class ExperienceRepository(WolfXDbContext context) : IExperienceRepository
{
    public Task<List<Experience>> GetAllAsync(CancellationToken ct = default) =>
        context.Experiences.AsNoTracking().OrderBy(e => e.DisplayOrder).ToListAsync(ct);

    public Task<Experience?> GetByIdAsync(Guid id, CancellationToken ct = default) =>
        context.Experiences.FirstOrDefaultAsync(e => e.Id == id, ct);

    public async Task<Experience> AddAsync(Experience experience, CancellationToken ct = default)
    {
        await context.Experiences.AddAsync(experience, ct);
        await context.SaveChangesAsync(ct);
        return experience;
    }

    public async Task UpdateAsync(Experience experience, CancellationToken ct = default)
    {
        context.Experiences.Update(experience);
        await context.SaveChangesAsync(ct);
    }

    public async Task DeleteAsync(Experience experience, CancellationToken ct = default)
    {
        context.Experiences.Remove(experience);
        await context.SaveChangesAsync(ct);
    }
}

public sealed class SkillRepository(WolfXDbContext context) : ISkillRepository
{
    public Task<List<Skill>> GetAllAsync(CancellationToken ct = default) =>
        context.Skills.AsNoTracking().OrderBy(s => s.Category).ThenBy(s => s.DisplayOrder).ThenBy(s => s.Name).ToListAsync(ct);

    public Task<Skill?> GetByIdAsync(Guid id, CancellationToken ct = default) =>
        context.Skills.FirstOrDefaultAsync(s => s.Id == id, ct);

    public async Task<Skill> AddAsync(Skill skill, CancellationToken ct = default)
    {
        await context.Skills.AddAsync(skill, ct);
        await context.SaveChangesAsync(ct);
        return skill;
    }

    public async Task UpdateAsync(Skill skill, CancellationToken ct = default)
    {
        context.Skills.Update(skill);
        await context.SaveChangesAsync(ct);
    }

    public async Task DeleteAsync(Skill skill, CancellationToken ct = default)
    {
        context.Skills.Remove(skill);
        await context.SaveChangesAsync(ct);
    }
}

public sealed class ContactMessageRepository(WolfXDbContext context) : IContactMessageRepository
{
    public Task<List<ContactMessage>> GetAllAsync(CancellationToken ct = default) =>
        context.ContactMessages.AsNoTracking().OrderByDescending(m => m.CreatedAt).ToListAsync(ct);

    public Task<ContactMessage?> GetByIdAsync(Guid id, CancellationToken ct = default) =>
        context.ContactMessages.FirstOrDefaultAsync(m => m.Id == id, ct);

    public async Task<ContactMessage> AddAsync(ContactMessage message, CancellationToken ct = default)
    {
        await context.ContactMessages.AddAsync(message, ct);
        await context.SaveChangesAsync(ct);
        return message;
    }

    public async Task UpdateAsync(ContactMessage message, CancellationToken ct = default)
    {
        context.ContactMessages.Update(message);
        await context.SaveChangesAsync(ct);
    }

    public async Task DeleteAsync(ContactMessage message, CancellationToken ct = default)
    {
        context.ContactMessages.Remove(message);
        await context.SaveChangesAsync(ct);
    }
}

public sealed class AuthRepository(WolfXDbContext context) : IAuthRepository
{
    public Task<AdminUser?> GetByEmailAsync(string email, CancellationToken ct = default) =>
        context.AdminUsers.FirstOrDefaultAsync(u => u.Email == email, ct);

    public Task<AdminUser?> GetByIdAsync(Guid id, CancellationToken ct = default) =>
        context.AdminUsers.AsNoTracking().FirstOrDefaultAsync(u => u.Id == id, ct);

    public Task<RefreshToken?> GetRefreshTokenByHashAsync(string tokenHash, CancellationToken ct = default) =>
        context.RefreshTokens
            .Include(rt => rt.AdminUser)
            .FirstOrDefaultAsync(rt => rt.TokenHash == tokenHash, ct);

    public async Task AddRefreshTokenAsync(RefreshToken refreshToken, CancellationToken ct = default)
    {
        await context.RefreshTokens.AddAsync(refreshToken, ct);
        await context.SaveChangesAsync(ct);
    }

    public async Task RevokeRefreshTokenAsync(RefreshToken refreshToken, string? replacedByHash = null, CancellationToken ct = default)
    {
        refreshToken.RevokedAt = DateTime.UtcNow;
        refreshToken.ReplacedByTokenHash = replacedByHash;
        await context.SaveChangesAsync(ct);
    }

    public async Task RevokeAllUserTokensAsync(Guid adminUserId, CancellationToken ct = default)
    {
        var activeTokens = await context.RefreshTokens
            .Where(rt => rt.AdminUserId == adminUserId && rt.RevokedAt == null)
            .ToListAsync(ct);

        var now = DateTime.UtcNow;
        foreach (var token in activeTokens)
        {
            token.RevokedAt = now;
        }

        await context.SaveChangesAsync(ct);
    }
}
