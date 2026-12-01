using Microsoft.AspNetCore.Mvc;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;

namespace WolfX.Api.Controllers;

[ApiController]
[Route("api/v1/portfolio")]
public sealed class PortfolioController(IPortfolioService portfolioService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(PortfolioAggregateDto), StatusCodes.Status200OK)]
    public async Task<ActionResult<PortfolioAggregateDto>> GetPortfolio(CancellationToken ct)
    {
        var result = await portfolioService.GetPortfolioAsync(ct);
        return Ok(result);
    }
}
