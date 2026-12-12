using WolfX.Application.DTOs;
using WolfX.Application.Interfaces;
using WolfX.Domain.Exceptions;

namespace WolfX.Application.Services;

public sealed class PortfolioService(
    IPortfolioRepository portfolioRepository,
    IExperienceRepository experienceRepository,
    IProjectRepository projectRepository,
    ISkillService skillService) : IPortfolioService
{
    public async Task<PortfolioAggregateDto> GetPortfolioAsync(CancellationToken ct = default)
    {
        var profile = await portfolioRepository.GetProfileAsync(ct)
            ?? throw new NotFoundException("Portfolio profile has not been initialized.");

        var experiences = await experienceRepository.GetAllAsync(ct);
        var featuredProjects = await projectRepository.GetAllAsync(featuredOnly: true, ct: ct);
        var imagesByProject = await projectRepository.GetImageMetadataByProjectIdsAsync(
            featuredProjects.Select(p => p.Id),
            ct);
        var skillCategories = await skillService.GetCategorizedAsync(ct);
        var learningItems = await portfolioRepository.GetLearningItemsAsync(ct);

        return new PortfolioAggregateDto(
            profile.ToDto(),
            experiences.Select(e => e.ToDto()).ToList(),
            featuredProjects
                .Select(p => p.ToDto(
                    imagesByProject.TryGetValue(p.Id, out var imgs)
                        ? imgs.Select(img => img.ToDto()).ToList()
                        : []))
                .ToList(),
            skillCategories,
            learningItems.Select(l => l.ToDto()).ToList());
    }

    public async Task<ProfileDto> GetProfileAsync(CancellationToken ct = default)
    {
        var profile = await portfolioRepository.GetProfileAsync(ct)
            ?? throw new NotFoundException("Portfolio profile has not been initialized.");
        return profile.ToDto();
    }

    public async Task<ProfileDto> UpdateProfileAsync(UpdateProfileRequest request, CancellationToken ct = default)
    {
        var profile = await portfolioRepository.GetProfileForUpdateAsync(ct)
            ?? throw new NotFoundException("Portfolio profile has not been initialized.");

        profile.BrandName = request.BrandName.Trim();
        profile.FullName = request.FullName.Trim();
        profile.HeroTagline = request.HeroTagline.Trim();
        profile.FooterMotto = request.FooterMotto.Trim();
        profile.Bio = request.Bio.Trim();
        profile.TypingRoles = CleanList(request.TypingRoles);
        profile.Highlights = CleanList(request.Highlights);
        profile.ResumeUrl = string.IsNullOrWhiteSpace(request.ResumeUrl)
            ? null
            : request.ResumeUrl.Trim();
        profile.SocialLinks.GitHub = request.SocialLinks.GitHub.Trim();
        profile.SocialLinks.LinkedIn = request.SocialLinks.LinkedIn.Trim();
        profile.SocialLinks.Twitter = request.SocialLinks.Twitter.Trim();
        profile.SocialLinks.Facebook = request.SocialLinks.Facebook.Trim();
        profile.SocialLinks.YouTube = request.SocialLinks.YouTube.Trim();
        profile.SocialLinks.Email = request.SocialLinks.Email.Trim();
        profile.SocialLinks.BuyMeACoffee = request.SocialLinks.BuyMeACoffee.Trim();
        profile.UpdatedAt = DateTime.UtcNow;

        await portfolioRepository.UpdateProfileAsync(profile, ct);
        return profile.ToDto();
    }

    private static List<string> CleanList(List<string>? items) =>
        items is null
            ? []
            : items.Select(x => x.Trim()).Where(x => !string.IsNullOrWhiteSpace(x)).ToList();
}
