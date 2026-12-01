using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Entities;
using WolfX.Domain.Exceptions;

namespace WolfX.Application.Services;

public sealed class ContactService(IContactMessageRepository repository) : IContactService
{
    public async Task<ContactSubmissionResponse> SubmitAsync(CreateContactMessageRequest request, CancellationToken ct = default)
    {
        var entity = new ContactMessage
        {
            Id = Guid.NewGuid(),
            SenderName = request.SenderName.Trim(),
            SenderEmail = request.SenderEmail.Trim(),
            Subject = request.Subject.Trim(),
            Message = request.Message.Trim(),
            IsRead = false,
            CreatedAt = DateTime.UtcNow
        };

        var saved = await repository.AddAsync(entity, ct);

        return new ContactSubmissionResponse(
            saved.Id,
            "Your message has been transmitted successfully. Thank you for reaching out!",
            saved.CreatedAt);
    }

    public async Task<List<ContactMessageDto>> GetAllAsync(CancellationToken ct = default)
    {
        var messages = await repository.GetAllAsync(ct);
        return messages.Select(m => m.ToDto()).ToList();
    }

    public async Task<ContactMessageDto> SetReadStatusAsync(Guid id, bool isRead, CancellationToken ct = default)
    {
        var message = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Contact message '{id}' was not found.");

        message.IsRead = isRead;
        await repository.UpdateAsync(message, ct);
        return message.ToDto();
    }

    public async Task DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var message = await repository.GetByIdAsync(id, ct)
            ?? throw new NotFoundException($"Contact message '{id}' was not found.");

        await repository.DeleteAsync(message, ct);
    }
}
