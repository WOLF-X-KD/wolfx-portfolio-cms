using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Exceptions;

namespace WolfX.Api.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/v1/admin/projects")]
public sealed class AdminProjectsController(IProjectService projectService) : ControllerBase
{
    private const int MaxFilesPerUpload = 12;

    [HttpGet]
    [ProducesResponseType(typeof(List<ProjectDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<List<ProjectDto>>> GetAll(CancellationToken ct)
    {
        var projects = await projectService.GetProjectsAsync(ct: ct);
        return Ok(projects);
    }

    [HttpPost]
    [ProducesResponseType(typeof(ProjectDto), StatusCodes.Status201Created)]
    public async Task<ActionResult<ProjectDto>> Create([FromBody] CreateProjectRequest request, CancellationToken ct)
    {
        var created = await projectService.CreateAsync(request, ct);
        return CreatedAtAction(nameof(ProjectsController.GetProjectById), "Projects", new { id = created.Id }, created);
    }

    [HttpPut("{id:guid}")]
    [ProducesResponseType(typeof(ProjectDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ProjectDto>> Update(Guid id, [FromBody] UpdateProjectRequest request, CancellationToken ct)
    {
        var updated = await projectService.UpdateAsync(id, request, ct);
        return Ok(updated);
    }

    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        await projectService.DeleteAsync(id, ct);
        return NoContent();
    }

    [HttpPost("{id:guid}/images")]
    [RequestSizeLimit(30 * 1024 * 1024)]
    [RequestFormLimits(MultipartBodyLengthLimit = 30 * 1024 * 1024)]
    [ProducesResponseType(typeof(List<ProjectImageDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<List<ProjectImageDto>>> UploadImages(
        Guid id,
        [FromForm(Name = "files")] List<IFormFile> files,
        CancellationToken ct)
    {
        if (files.Count == 0 && Request.HasFormContentType && Request.Form.Files.Count > 0)
        {
            files = Request.Form.Files.ToList();
        }

        if (files.Count > MaxFilesPerUpload)
        {
            throw new BadRequestException($"You can upload at most {MaxFilesPerUpload} images at once.");
        }

        var inputs = new List<UploadProjectImageInput>(files.Count);
        foreach (var file in files)
        {
            if (file.Length > 5 * 1024 * 1024)
            {
                throw new BadRequestException($"Image '{file.FileName}' exceeds the 5 MB size limit.");
            }

            await using var ms = new MemoryStream((int)Math.Min(file.Length, 5 * 1024 * 1024));
            await file.CopyToAsync(ms, ct);
            inputs.Add(new UploadProjectImageInput(file.FileName, file.ContentType, ms.ToArray()));
        }

        var images = await projectService.UploadImagesAsync(id, inputs, ct);
        return Ok(images);
    }

    [HttpPut("{id:guid}/images/reorder")]
    [ProducesResponseType(typeof(List<ProjectImageDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<List<ProjectImageDto>>> ReorderImages(
        Guid id,
        [FromBody] ReorderProjectImagesRequest request,
        CancellationToken ct)
    {
        var images = await projectService.ReorderImagesAsync(id, request, ct);
        return Ok(images);
    }

    [HttpDelete("{id:guid}/images/{imageId:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DeleteImage(Guid id, Guid imageId, CancellationToken ct)
    {
        await projectService.DeleteImageAsync(id, imageId, ct);
        return NoContent();
    }
}
