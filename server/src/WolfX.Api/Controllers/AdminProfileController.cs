using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;

namespace WolfX.Api.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/v1/admin/profile")]
public sealed class AdminProfileController(IPortfolioService portfolioService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(ProfileDto), StatusCodes.Status200OK)]
    public async Task<ActionResult<ProfileDto>> Get(CancellationToken ct)
    {
        var profile = await portfolioService.GetProfileAsync(ct);
        return Ok(profile);
    }

    [HttpPut]
    [ProducesResponseType(typeof(ProfileDto), StatusCodes.Status200OK)]
    public async Task<ActionResult<ProfileDto>> Update([FromBody] UpdateProfileRequest request, CancellationToken ct)
    {
        var updated = await portfolioService.UpdateProfileAsync(request, ct);
        return Ok(updated);
    }
}
