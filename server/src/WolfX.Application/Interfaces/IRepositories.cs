using WolfX.Application.DTOs;
using WolfX.Domain.Entities;

namespace WolfX.Application.Interfaces;

public interface IPortfolioRepository
{
    Task<Profile?> GetProfileAsync(CancellationToken ct = default);
    Task<Profile?> GetProfileForUpdateAsync(CancellationToken ct = default);
    Task UpdateProfileAsync(Profile profile, CancellationToken ct = default);
    Task<List<LearningItem>> GetLearningItemsAsync(CancellationToken ct = default);
    Task<LearningItem?> GetLearningItemByIdAsync(Guid id, CancellationToken ct = default);
    Task<LearningItem> AddLearningItemAsync(LearningItem item, CancellationToken ct = default);
    Task UpdateLearningItemAsync(LearningItem item, CancellationToken ct = default);
    Task DeleteLearningItemAsync(LearningItem item, CancellationToken ct = default);
}

public interface IProjectRepository
{
    Task<List<Project>> GetAllAsync(string? category = null, string? tech = null, bool? featuredOnly = null, CancellationToken ct = default);
    Task<Project?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task<bool> ExistsAsync(Guid id, CancellationToken ct = default);
    Task<Project> AddAsync(Project project, CancellationToken ct = default);
    Task UpdateAsync(Project project, CancellationToken ct = default);
    Task DeleteAsync(Project project, CancellationToken ct = default);
    Task<Dictionary<Guid, List<ProjectImageMetadata>>> GetImageMetadataByProjectIdsAsync(IEnumerable<Guid> projectIds, CancellationToken ct = default);
    Task<ProjectImageBinary?> GetImageBinaryAsync(Guid projectId, Guid imageId, CancellationToken ct = default);
    Task<int> GetImageCountAsync(Guid projectId, CancellationToken ct = default);
    Task<int> GetMaxImageOrderAsync(Guid projectId, CancellationToken ct = default);
    Task AddImagesAsync(List<ProjectImage> images, CancellationToken ct = default);
    Task ReorderImagesAsync(Guid projectId, IReadOnlyList<(Guid ImageId, int DisplayOrder)> newOrders, CancellationToken ct = default);
    Task<bool> DeleteImageAsync(Guid projectId, Guid imageId, CancellationToken ct = default);
}

public interface IExperienceRepository
{
    Task<List<Experience>> GetAllAsync(CancellationToken ct = default);
    Task<Experience?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task<Experience> AddAsync(Experience experience, CancellationToken ct = default);
    Task UpdateAsync(Experience experience, CancellationToken ct = default);
    Task DeleteAsync(Experience experience, CancellationToken ct = default);
}

public interface ISkillRepository
{
    Task<List<Skill>> GetAllAsync(CancellationToken ct = default);
    Task<Skill?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task<Skill> AddAsync(Skill skill, CancellationToken ct = default);
    Task UpdateAsync(Skill skill, CancellationToken ct = default);
    Task DeleteAsync(Skill skill, CancellationToken ct = default);
}

public interface IContactMessageRepository
{
    Task<List<ContactMessage>> GetAllAsync(CancellationToken ct = default);
    Task<ContactMessage?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task<ContactMessage> AddAsync(ContactMessage message, CancellationToken ct = default);
    Task UpdateAsync(ContactMessage message, CancellationToken ct = default);
    Task DeleteAsync(ContactMessage message, CancellationToken ct = default);
}

public interface IAuthRepository
{
    Task<AdminUser?> GetByEmailAsync(string email, CancellationToken ct = default);
    Task<AdminUser?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task<RefreshToken?> GetRefreshTokenByHashAsync(string tokenHash, CancellationToken ct = default);
    Task AddRefreshTokenAsync(RefreshToken refreshToken, CancellationToken ct = default);
    Task RevokeRefreshTokenAsync(RefreshToken refreshToken, string? replacedByHash = null, CancellationToken ct = default);
    Task RevokeAllUserTokensAsync(Guid adminUserId, CancellationToken ct = default);
}
