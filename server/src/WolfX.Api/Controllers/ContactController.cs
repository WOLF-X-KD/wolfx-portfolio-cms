using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;

namespace WolfX.Api.Controllers;

[ApiController]
[Route("api/v1/contact")]
public sealed class ContactController(IContactService contactService) : ControllerBase
{
    [HttpPost]
    [EnableRateLimiting("contact")]
    [ProducesResponseType(typeof(ContactSubmissionResponse), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status429TooManyRequests)]
    public async Task<ActionResult<ContactSubmissionResponse>> Submit(
        [FromBody] CreateContactMessageRequest request,
        CancellationToken ct)
    {
        var response = await contactService.SubmitAsync(request, ct);
        return StatusCode(StatusCodes.Status201Created, response);
    }
}
