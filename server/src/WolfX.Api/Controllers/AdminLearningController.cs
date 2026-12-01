using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;

namespace WolfX.Api.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/v1/admin/learning")]
public sealed class AdminLearningController(ILearningService learningService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(List<LearningItemDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<List<LearningItemDto>>> GetAll(CancellationToken ct)
    {
        var items = await learningService.GetAllAsync(ct);
        return Ok(items);
    }

    [HttpPost]
    [ProducesResponseType(typeof(LearningItemDto), StatusCodes.Status201Created)]
    public async Task<ActionResult<LearningItemDto>> Create([FromBody] CreateLearningItemRequest request, CancellationToken ct)
    {
        var created = await learningService.CreateAsync(request, ct);
        return StatusCode(StatusCodes.Status201Created, created);
    }

    [HttpPut("{id:guid}")]
    [ProducesResponseType(typeof(LearningItemDto), StatusCodes.Status200OK)]
    public async Task<ActionResult<LearningItemDto>> Update(Guid id, [FromBody] UpdateLearningItemRequest request, CancellationToken ct)
    {
        var updated = await learningService.UpdateAsync(id, request, ct);
        return Ok(updated);
    }

    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        await learningService.DeleteAsync(id, ct);
        return NoContent();
    }
}
