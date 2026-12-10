using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Entities;
using WolfX.Domain.Exceptions;

namespace WolfX.Application.Services;

public sealed class ProjectService(IProjectRepository repository) : IProjectService
{
    private const int MaxImagesPerProject = 12;
    private const int MaxImageBytes = 5 * 1024 * 1024; // 5 MB

    public async Task<List<ProjectDto>> GetProjectsAsync(string? category = null, string? tech = null, CancellationToken ct = default)
    {
        var projects = await repository.GetAllAsync(category, tech, ct: ct);
        var imagesByProject = await repository.GetImageMetadataByProjectIdsAsync(projects.Select(p => p.Id), ct);

        return projects
            .Select(p => p.ToDto(GetImageDtos(imagesByProject, p.Id)))
            .ToList();
    }

    public async Task<ProjectDto> GetByIdAsync(Guid id, CancellationToken ct = default)
    {
        var project = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Project '{id}' was not found.");
        var imagesByProject = await repository.GetImageMetadataByProjectIdsAsync([project.Id], ct);
        return project.ToDto(GetImageDtos(imagesByProject, project.Id));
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
        return created.ToDto([]);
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
        var imagesByProject = await repository.GetImageMetadataByProjectIdsAsync([project.Id], ct);
        return project.ToDto(GetImageDtos(imagesByProject, project.Id));
    }

    public async Task DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var project = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Project '{id}' was not found.");

        await repository.DeleteAsync(project, ct);
    }

    public async Task<ProjectImageBinary> GetImageAsync(Guid projectId, Guid imageId, CancellationToken ct = default) =>
        await repository.GetImageBinaryAsync(projectId, imageId, ct)
            ?? throw new NotFoundException($"Image '{imageId}' for project '{projectId}' was not found.");

    public async Task<List<ProjectImageDto>> UploadImagesAsync(
        Guid projectId,
        IReadOnlyList<UploadProjectImageInput> files,
        CancellationToken ct = default)
    {
        if (!await repository.ExistsAsync(projectId, ct))
        {
            throw new NotFoundException($"Project '{projectId}' was not found.");
        }

        if (files.Count == 0)
        {
            throw new BadRequestException("Please select at least one image file to upload.");
        }

        var existingCount = await repository.GetImageCountAsync(projectId, ct);
        if (existingCount + files.Count > MaxImagesPerProject)
        {
            throw new BadRequestException($"A project can have at most {MaxImagesPerProject} images.");
        }

        var nextOrder = await repository.GetMaxImageOrderAsync(projectId, ct) + 1;
        var now = DateTime.UtcNow;
        var entities = new List<ProjectImage>(files.Count);

        foreach (var file in files)
        {
            if (file.Data.Length == 0)
            {
                throw new BadRequestException($"Image '{file.FileName}' is empty.");
            }

            if (file.Data.Length > MaxImageBytes)
            {
                throw new BadRequestException($"Image '{file.FileName}' exceeds the 5 MB size limit.");
            }

            var detectedContentType = DetectImageContentType(file.Data)
                ?? throw new BadRequestException($"File '{file.FileName}' is not a valid PNG, JPEG, WebP, or GIF image.");

            var safeFileName = Path.GetFileName(file.FileName)?.Trim();
            if (string.IsNullOrWhiteSpace(safeFileName))
            {
                safeFileName = $"project-image-{nextOrder}";
            }
            else if (safeFileName.Length > 255)
            {
                safeFileName = safeFileName[..255];
            }

            entities.Add(new ProjectImage
            {
                Id = Guid.NewGuid(),
                ProjectId = projectId,
                FileName = safeFileName,
                ContentType = detectedContentType,
                Data = file.Data,
                DisplayOrder = nextOrder++,
                CreatedAt = now
            });
        }

        await repository.AddImagesAsync(entities, ct);
        var imagesByProject = await repository.GetImageMetadataByProjectIdsAsync([projectId], ct);
        return GetImageDtos(imagesByProject, projectId);
    }

    public async Task<List<ProjectImageDto>> ReorderImagesAsync(
        Guid projectId,
        ReorderProjectImagesRequest request,
        CancellationToken ct = default)
    {
        if (!await repository.ExistsAsync(projectId, ct))
        {
            throw new NotFoundException($"Project '{projectId}' was not found.");
        }

        if (request.ImageIds.Count != request.ImageIds.Distinct().Count())
        {
            throw new BadRequestException("Duplicate image IDs are not allowed.");
        }

        var existingMap = await repository.GetImageMetadataByProjectIdsAsync([projectId], ct);
        var existing = existingMap.TryGetValue(projectId, out var list) ? list : [];
        var existingIds = existing.Select(x => x.Id).ToHashSet();

        if (request.ImageIds.Any(id => !existingIds.Contains(id)))
        {
            throw new BadRequestException("One or more image IDs do not belong to this project.");
        }

        var orderedIds = request.ImageIds.ToList();
        foreach (var item in existing)
        {
            if (!orderedIds.Contains(item.Id))
            {
                orderedIds.Add(item.Id);
            }
        }

        var newOrders = orderedIds
            .Select((id, index) => (ImageId: id, DisplayOrder: index + 1))
            .ToList();

        await repository.ReorderImagesAsync(projectId, newOrders, ct);
        var updatedMap = await repository.GetImageMetadataByProjectIdsAsync([projectId], ct);
        return GetImageDtos(updatedMap, projectId);
    }

    public async Task DeleteImageAsync(Guid projectId, Guid imageId, CancellationToken ct = default)
    {
        var deleted = await repository.DeleteImageAsync(projectId, imageId, ct);
        if (!deleted)
        {
            throw new NotFoundException($"Image '{imageId}' for project '{projectId}' was not found.");
        }
    }

    private static List<ProjectImageDto> GetImageDtos(
        Dictionary<Guid, List<ProjectImageMetadata>> imagesByProject,
        Guid projectId) =>
        imagesByProject.TryGetValue(projectId, out var list)
            ? list.Select(img => img.ToDto()).ToList()
            : [];

    private static string? DetectImageContentType(byte[] data)
    {
        // PNG: 89 50 4E 47 0D 0A 1A 0A
        if (data.Length >= 8 &&
            data[0] == 0x89 && data[1] == 0x50 && data[2] == 0x4E && data[3] == 0x47 &&
            data[4] == 0x0D && data[5] == 0x0A && data[6] == 0x1A && data[7] == 0x0A)
        {
            return "image/png";
        }

        // JPEG: FF D8 FF
        if (data.Length >= 3 &&
            data[0] == 0xFF && data[1] == 0xD8 && data[2] == 0xFF)
        {
            return "image/jpeg";
        }

        // GIF87a / GIF89a
        if (data.Length >= 6 &&
            data[0] == 0x47 && data[1] == 0x49 && data[2] == 0x46 && data[3] == 0x38 &&
            (data[4] == 0x37 || data[4] == 0x39) && data[5] == 0x61)
        {
            return "image/gif";
        }

        // WebP: RIFF....WEBP
        if (data.Length >= 12 &&
            data[0] == 0x52 && data[1] == 0x49 && data[2] == 0x46 && data[3] == 0x46 &&
            data[8] == 0x57 && data[9] == 0x45 && data[10] == 0x42 && data[11] == 0x50)
        {
            return "image/webp";
        }

        return null;
    }

    private static List<string> NormalizeList(List<string>? items) =>
        items is null
            ? []
            : items.Select(x => x.Trim()).Where(x => !string.IsNullOrWhiteSpace(x)).Distinct(StringComparer.OrdinalIgnoreCase).ToList();

    private static string? NormalizeOptionalUrl(string? url) =>
        string.IsNullOrWhiteSpace(url) ? null : url.Trim();
}
