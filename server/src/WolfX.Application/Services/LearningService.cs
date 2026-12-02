using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Entities;
using WolfX.Domain.Exceptions;

namespace WolfX.Application.Services;

public sealed class LearningService(IPortfolioRepository repository) : ILearningService
{
    public async Task<List<LearningItemDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await repository.GetLearningItemsAsync(ct);
        return items.Select(i => i.ToDto()).ToList();
    }

    public async Task<LearningItemDto> CreateAsync(CreateLearningItemRequest request, CancellationToken ct = default)
    {
        var entity = new LearningItem
        {
            Id = Guid.NewGuid(),
            Topic = request.Topic.Trim(),
            Focus = request.Focus.Trim(),
            DisplayOrder = request.DisplayOrder
        };

        var created = await repository.AddLearningItemAsync(entity, ct);
        return created.ToDto();
    }

    public async Task<LearningItemDto> UpdateAsync(Guid id, UpdateLearningItemRequest request, CancellationToken ct = default)
    {
        var entity = await repository.GetLearningItemByIdAsync(id, ct)
            ?? throw new NotFoundException($"Learning item '{id}' was not found.");

        entity.Topic = request.Topic.Trim();
        entity.Focus = request.Focus.Trim();
        entity.DisplayOrder = request.DisplayOrder;

        await repository.UpdateLearningItemAsync(entity, ct);
        return entity.ToDto();
    }

    public async Task DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var entity = await repository.GetLearningItemByIdAsync(id, ct)
            ?? throw new NotFoundException($"Learning item '{id}' was not found.");

        await repository.DeleteLearningItemAsync(entity, ct);
    }
}
