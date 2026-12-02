using Microsoft.Extensions.DependencyInjection;
using WolfX.Application.Interfaces;
using WolfX.Application.Services;

namespace WolfX.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<IPortfolioService, PortfolioService>();
        services.AddScoped<ILearningService, LearningService>();
        services.AddScoped<IProjectService, ProjectService>();
        services.AddScoped<IExperienceService, ExperienceService>();
        services.AddScoped<ISkillService, SkillService>();
        services.AddScoped<IContactService, ContactService>();
        services.AddScoped<IAuthService, AuthService>();

        return services;
    }
}
