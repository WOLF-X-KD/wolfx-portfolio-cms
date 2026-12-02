using Microsoft.AspNetCore.Mvc;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;

namespace WolfX.Api.Controllers;

[ApiController]
[Route("api/v1/projects")]
public sealed class ProjectsController(IProjectService projectService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(List<ProjectDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<List<ProjectDto>>> GetProjects(
        [FromQuery] string? category,
        [FromQuery] string? tech,
        CancellationToken ct)
    {
        var projects = await projectService.GetProjectsAsync(category, tech, ct);
        return Ok(projects);
    }

    [HttpGet("{id:guid}")]
    [ProducesResponseType(typeof(ProjectDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ProjectDto>> GetProjectById(Guid id, CancellationToken ct)
    {
        var project = await projectService.GetByIdAsync(id, ct);
        return Ok(project);
    }
}
