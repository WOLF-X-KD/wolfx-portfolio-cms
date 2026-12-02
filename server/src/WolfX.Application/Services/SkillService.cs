using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Entities;
using WolfX.Domain.Exceptions;

namespace WolfX.Application.Services;

public sealed class SkillService(ISkillRepository repository) : ISkillService
{
    private static readonly string[] PreferredCategoryOrder =
    [
        "Frontend Development",
        "Backend Development",
        "Database Technologies",
        "Artificial Intelligence & ML",
        "Cloud, DevOps & Tools",
        "Testing & QA",
        "Design & Creative"
    ];

    public async Task<List<SkillDto>> GetAllAsync(CancellationToken ct = default)
    {
        var skills = await repository.GetAllAsync(ct);
        return skills.Select(s => s.ToDto()).ToList();
    }

    public async Task<List<SkillCategoryDto>> GetCategorizedAsync(CancellationToken ct = default)
    {
        var skills = await repository.GetAllAsync(ct);

        return skills
            .GroupBy(s => s.Category)
            .OrderBy(g =>
            {
                var idx = Array.IndexOf(PreferredCategoryOrder, g.Key);
                return idx >= 0 ? idx : int.MaxValue;
            })
            .ThenBy(g => g.Key)
            .Select(g => new SkillCategoryDto(
                g.Key,
                g.OrderBy(s => s.DisplayOrder).ThenBy(s => s.Name).Select(s => s.ToDto()).ToList()))
            .ToList();
    }

    public async Task<SkillDto> CreateAsync(CreateSkillRequest request, CancellationToken ct = default)
    {
        var skill = new Skill
        {
            Id = Guid.NewGuid(),
            Name = request.Name.Trim(),
            Category = request.Category.Trim(),
            DisplayOrder = request.DisplayOrder
        };

        var created = await repository.AddAsync(skill, ct);
        return created.ToDto();
    }

    public async Task<SkillDto> UpdateAsync(Guid id, UpdateSkillRequest request, CancellationToken ct = default)
    {
        var skill = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Skill '{id}' was not found.");

        skill.Name = request.Name.Trim();
        skill.Category = request.Category.Trim();
        skill.DisplayOrder = request.DisplayOrder;

        await repository.UpdateAsync(skill, ct);
        return skill.ToDto();
    }

    public async Task DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var skill = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Skill '{id}' was not found.");

        await repository.DeleteAsync(skill, ct);
    }
}
