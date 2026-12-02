using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;

namespace WolfX.Api.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/v1/admin/skills")]
public sealed class AdminSkillsController(ISkillService skillService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(List<SkillDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<List<SkillDto>>> GetAll(CancellationToken ct)
    {
        var skills = await skillService.GetAllAsync(ct);
        return Ok(skills);
    }

    [HttpPost]
    [ProducesResponseType(typeof(SkillDto), StatusCodes.Status201Created)]
    public async Task<ActionResult<SkillDto>> Create([FromBody] CreateSkillRequest request, CancellationToken ct)
    {
        var created = await skillService.CreateAsync(request, ct);
        return StatusCode(StatusCodes.Status201Created, created);
    }

    [HttpPut("{id:guid}")]
    [ProducesResponseType(typeof(SkillDto), StatusCodes.Status200OK)]
    public async Task<ActionResult<SkillDto>> Update(Guid id, [FromBody] UpdateSkillRequest request, CancellationToken ct)
    {
        var updated = await skillService.UpdateAsync(id, request, ct);
        return Ok(updated);
    }

    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        await skillService.DeleteAsync(id, ct);
        return NoContent();
    }
}
