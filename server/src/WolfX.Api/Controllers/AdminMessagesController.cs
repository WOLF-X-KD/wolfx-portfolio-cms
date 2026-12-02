using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;

namespace WolfX.Api.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/v1/admin/messages")]
public sealed class AdminMessagesController(IContactService contactService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(List<ContactMessageDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<List<ContactMessageDto>>> GetAll(CancellationToken ct)
    {
        var messages = await contactService.GetAllAsync(ct);
        return Ok(messages);
    }

    [HttpPatch("{id:guid}/read")]
    [ProducesResponseType(typeof(ContactMessageDto), StatusCodes.Status200OK)]
    public async Task<ActionResult<ContactMessageDto>> UpdateReadStatus(
        Guid id,
        [FromBody] UpdateReadStatusRequest? request,
        CancellationToken ct)
    {
        var isRead = request?.IsRead ?? true;
        var updated = await contactService.SetReadStatusAsync(id, isRead, ct);
        return Ok(updated);
    }

    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        await contactService.DeleteAsync(id, ct);
        return NoContent();
    }
}
