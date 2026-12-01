using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;

namespace WolfX.Api.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/v1/admin/experiences")]
public sealed class AdminExperiencesController(IExperienceService experienceService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(List<ExperienceDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<List<ExperienceDto>>> GetAll(CancellationToken ct)
    {
        var items = await experienceService.GetAllAsync(ct);
        return Ok(items);
    }

    [HttpPost]
    [ProducesResponseType(typeof(ExperienceDto), StatusCodes.Status201Created)]
    public async Task<ActionResult<ExperienceDto>> Create([FromBody] CreateExperienceRequest request, CancellationToken ct)
    {
        var created = await experienceService.CreateAsync(request, ct);
        return StatusCode(StatusCodes.Status201Created, created);
    }

    [HttpPut("{id:guid}")]
    [ProducesResponseType(typeof(ExperienceDto), StatusCodes.Status200OK)]
    public async Task<ActionResult<ExperienceDto>> Update(Guid id, [FromBody] UpdateExperienceRequest request, CancellationToken ct)
    {
        var updated = await experienceService.UpdateAsync(id, request, ct);
        return Ok(updated);
    }

    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        await experienceService.DeleteAsync(id, ct);
        return NoContent();
    }
}
