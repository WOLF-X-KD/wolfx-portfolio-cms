using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Entities;
using WolfX.Domain.Exceptions;

namespace WolfX.Application.Services;

public sealed class ProjectService(IProjectRepository repository) : IProjectService
{
    public async Task<List<ProjectDto>> GetProjectsAsync(string? category = null, string? tech = null, CancellationToken ct = default)
    {
        var projects = await repository.GetAllAsync(category, tech, ct: ct);
        return projects.Select(p => p.ToDto()).ToList();
    }

    public async Task<ProjectDto> GetByIdAsync(Guid id, CancellationToken ct = default)
    {
        var project = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Project '{id}' was not found.");
        return project.ToDto();
    }

    public async Task<ProjectDto> CreateAsync(CreateProjectRequest request, CancellationToken ct = default)
    {
        var project = new Project
        {
            Id = Guid.NewGuid(),
            Title = request.Title.Trim(),
            Category = request.Category.Trim(),
            Description = request.Description.Trim(),
            TechStack = NormalizeList(request.TechStack),
            Featured = request.Featured,
            GitHubUrl = NormalizeOptionalUrl(request.GitHubUrl),
            LiveUrl = NormalizeOptionalUrl(request.LiveUrl),
            DisplayOrder = request.DisplayOrder,
            CreatedAt = DateTime.UtcNow
        };

        var created = await repository.AddAsync(project, ct);
        return created.ToDto();
    }

    public async Task<ProjectDto> UpdateAsync(Guid id, UpdateProjectRequest request, CancellationToken ct = default)
    {
        var project = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Project '{id}' was not found.");

        project.Title = request.Title.Trim();
        project.Category = request.Category.Trim();
        project.Description = request.Description.Trim();
        project.TechStack = NormalizeList(request.TechStack);
        project.Featured = request.Featured;
        project.GitHubUrl = NormalizeOptionalUrl(request.GitHubUrl);
        project.LiveUrl = NormalizeOptionalUrl(request.LiveUrl);
        project.DisplayOrder = request.DisplayOrder;

        await repository.UpdateAsync(project, ct);
        return project.ToDto();
    }

    public async Task DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var project = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Project '{id}' was not found.");

        await repository.DeleteAsync(project, ct);
    }

    private static List<string> NormalizeList(List<string>? items) =>
        items is null
            ? []
            : items.Select(x => x.Trim()).Where(x => !string.IsNullOrWhiteSpace(x)).Distinct(StringComparer.OrdinalIgnoreCase).ToList();

    private static string? NormalizeOptionalUrl(string? url) =>
        string.IsNullOrWhiteSpace(url) ? null : url.Trim();
}
