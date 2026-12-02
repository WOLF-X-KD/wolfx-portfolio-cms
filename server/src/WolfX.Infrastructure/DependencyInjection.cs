using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using WolfX.Application.Interfaces;
using WolfX.Infrastructure.Persistence;
using WolfX.Infrastructure.Repositories;
using WolfX.Infrastructure.Security;

namespace WolfX.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var rawConnectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
        var connectionString = PostgreSqlConnectionHelper.Normalize(rawConnectionString);

        services.AddDbContext<WolfXDbContext>(options =>
            options.UseNpgsql(connectionString, npgsql =>
                npgsql.MigrationsAssembly(typeof(WolfXDbContext).Assembly.FullName)));

        services.Configure<JwtOptions>(opts =>
        {
            var section = configuration.GetSection(JwtOptions.SectionName);
            opts.Issuer = section[nameof(JwtOptions.Issuer)] ?? opts.Issuer;
            opts.Audience = section[nameof(JwtOptions.Audience)] ?? opts.Audience;
            opts.SigningKey = section[nameof(JwtOptions.SigningKey)] ?? opts.SigningKey;
            if (int.TryParse(section[nameof(JwtOptions.AccessTokenMinutes)], out var accessMins))
                opts.AccessTokenMinutes = accessMins;
            if (int.TryParse(section[nameof(JwtOptions.RefreshTokenDays)], out var refreshDays))
                opts.RefreshTokenDays = refreshDays;
        });

        services.AddSingleton<IPasswordHasher, PasswordHasher>();
        services.AddSingleton<IJwtTokenService, JwtTokenService>();

        services.AddScoped<IPortfolioRepository, PortfolioRepository>();
        services.AddScoped<IProjectRepository, ProjectRepository>();
        services.AddScoped<IExperienceRepository, ExperienceRepository>();
        services.AddScoped<ISkillRepository, SkillRepository>();
        services.AddScoped<IContactMessageRepository, ContactMessageRepository>();
        services.AddScoped<IAuthRepository, AuthRepository>();

        return services;
    }
}
