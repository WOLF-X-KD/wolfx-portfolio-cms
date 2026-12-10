using WolfX.Application.DTOs;

namespace WolfX.Application.Interfaces;

public interface IPortfolioService
{
    Task<PortfolioAggregateDto> GetPortfolioAsync(CancellationToken ct = default);
    Task<ProfileDto> GetProfileAsync(CancellationToken ct = default);
    Task<ProfileDto> UpdateProfileAsync(UpdateProfileRequest request, CancellationToken ct = default);
}

public interface ILearningService
{
    Task<List<LearningItemDto>> GetAllAsync(CancellationToken ct = default);
    Task<LearningItemDto> CreateAsync(CreateLearningItemRequest request, CancellationToken ct = default);
    Task<LearningItemDto> UpdateAsync(Guid id, UpdateLearningItemRequest request, CancellationToken ct = default);
    Task DeleteAsync(Guid id, CancellationToken ct = default);
}

public interface IProjectService
{
    Task<List<ProjectDto>> GetProjectsAsync(string? category = null, string? tech = null, CancellationToken ct = default);
    Task<ProjectDto> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task<ProjectDto> CreateAsync(CreateProjectRequest request, CancellationToken ct = default);
    Task<ProjectDto> UpdateAsync(Guid id, UpdateProjectRequest request, CancellationToken ct = default);
    Task DeleteAsync(Guid id, CancellationToken ct = default);
    Task<ProjectImageBinary> GetImageAsync(Guid projectId, Guid imageId, CancellationToken ct = default);
    Task<List<ProjectImageDto>> UploadImagesAsync(Guid projectId, IReadOnlyList<UploadProjectImageInput> files, CancellationToken ct = default);
    Task<List<ProjectImageDto>> ReorderImagesAsync(Guid projectId, ReorderProjectImagesRequest request, CancellationToken ct = default);
    Task DeleteImageAsync(Guid projectId, Guid imageId, CancellationToken ct = default);
}

public interface IExperienceService
{
    Task<List<ExperienceDto>> GetAllAsync(CancellationToken ct = default);
    Task<ExperienceDto> CreateAsync(CreateExperienceRequest request, CancellationToken ct = default);
    Task<ExperienceDto> UpdateAsync(Guid id, UpdateExperienceRequest request, CancellationToken ct = default);
    Task DeleteAsync(Guid id, CancellationToken ct = default);
}

public interface ISkillService
{
    Task<List<SkillDto>> GetAllAsync(CancellationToken ct = default);
    Task<List<SkillCategoryDto>> GetCategorizedAsync(CancellationToken ct = default);
    Task<SkillDto> CreateAsync(CreateSkillRequest request, CancellationToken ct = default);
    Task<SkillDto> UpdateAsync(Guid id, UpdateSkillRequest request, CancellationToken ct = default);
    Task DeleteAsync(Guid id, CancellationToken ct = default);
}

public interface IContactService
{
    Task<ContactSubmissionResponse> SubmitAsync(CreateContactMessageRequest request, CancellationToken ct = default);
    Task<List<ContactMessageDto>> GetAllAsync(CancellationToken ct = default);
    Task<ContactMessageDto> SetReadStatusAsync(Guid id, bool isRead, CancellationToken ct = default);
    Task DeleteAsync(Guid id, CancellationToken ct = default);
}

public interface IAuthService
{
    Task<AuthResult> LoginAsync(LoginRequest request, CancellationToken ct = default);
    Task<AuthResult> RefreshAsync(string? refreshToken, CancellationToken ct = default);
    Task LogoutAsync(string? refreshToken, CancellationToken ct = default);
    Task<AdminUserDto> GetCurrentUserAsync(Guid userId, CancellationToken ct = default);
}
