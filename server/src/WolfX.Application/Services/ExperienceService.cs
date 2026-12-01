using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Entities;
using WolfX.Domain.Exceptions;

namespace WolfX.Application.Services;

public sealed class ExperienceService(IExperienceRepository repository) : IExperienceService
{
    public async Task<List<ExperienceDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await repository.GetAllAsync(ct);
        return items.Select(e => e.ToDto()).ToList();
    }

    public async Task<ExperienceDto> CreateAsync(CreateExperienceRequest request, CancellationToken ct = default)
    {
        var entity = new Experience
        {
            Id = Guid.NewGuid(),
            Company = request.Company.Trim(),
            Role = request.Role.Trim(),
            Period = string.IsNullOrWhiteSpace(request.Period) ? "Current" : request.Period.Trim(),
            Summary = request.Summary.Trim(),
            AreasOfInvolvement = CleanStrings(request.AreasOfInvolvement),
            RelatedProjects = CleanStrings(request.RelatedProjects),
            DisplayOrder = request.DisplayOrder,
            CreatedAt = DateTime.UtcNow
        };

        var created = await repository.AddAsync(entity, ct);
        return created.ToDto();
    }

    public async Task<ExperienceDto> UpdateAsync(Guid id, UpdateExperienceRequest request, CancellationToken ct = default)
    {
        var entity = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Experience '{id}' was not found.");

        entity.Company = request.Company.Trim();
        entity.Role = request.Role.Trim();
        entity.Period = string.IsNullOrWhiteSpace(request.Period) ? "Current" : request.Period.Trim();
        entity.Summary = request.Summary.Trim();
        entity.AreasOfInvolvement = CleanStrings(request.AreasOfInvolvement);
        entity.RelatedProjects = CleanStrings(request.RelatedProjects);
        entity.DisplayOrder = request.DisplayOrder;

        await repository.UpdateAsync(entity, ct);
        return entity.ToDto();
    }

    public async Task DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var entity = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Experience '{id}' was not found.");

        await repository.DeleteAsync(entity, ct);
    }

    private static List<string> CleanStrings(List<string>? items) =>
        items is null ? [] : items.Select(x => x.Trim()).Where(x => !string.IsNullOrWhiteSpace(x)).ToList();
}
