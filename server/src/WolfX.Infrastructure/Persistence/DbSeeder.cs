using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using WolfX.Application.Interfaces;
using WolfX.Domain.Entities;

namespace WolfX.Infrastructure.Persistence;

public static class DbSeeder
{
    public static async Task SeedAsync(
        WolfXDbContext context,
        IPasswordHasher passwordHasher,
        IConfiguration configuration,
        bool isDevelopment = false,
        ILogger? logger = null,
        CancellationToken ct = default)
    {
        if (!await context.Profiles.AnyAsync(ct))
        {
            var profile = new Profile
            {
                Id = Guid.NewGuid(),
                BrandName = "WOLF X",
                FullName = "K. Dinupa Dulnith",
                HeroTagline = "ENGINEERING IDEAS INTO REALITY",
                FooterMotto = "THINK DIFFERENT. BUILD BETTER. KEEP EVOLVING.",
                TypingRoles =
                [
                    "Software Engineer | Full-Stack Developer",
                    "AI Enthusiast | Problem Solver",
                    "Building Scalable & Intelligent Solutions"
                ],
                Bio = "I'm K. Dinupa Dulnith, a passionate Software Engineer and Full-Stack Developer focused on creating modern, scalable, and intelligent software solutions. Currently working with D.J. Group of Companies, contributing to real-world business applications, enterprise web solutions, and digital transformation initiatives.",
                Highlights =
                [
                    "Working with D.J. Group of Companies",
                    "4th Year Undergraduate at SLIIT",
                    "Passionate about Full-Stack Development & Software Architecture",
                    "Exploring Artificial Intelligence, NLP & Machine Learning",
                    "Building scalable applications and enterprise systems",
                    "Interested in Application Security & DevOps",
                    "Creating under the personal brand WOLF X"
                ],
                SocialLinks = new SocialLinks
                {
                    GitHub = "https://github.com/WOLF-X-KD",
                    LinkedIn = "https://linkedin.com/in/dinupa-dulnith",
                    Twitter = "https://twitter.com/TechWolf-d",
                    Facebook = "https://fb.com/dinupa-dulnith",
                    YouTube = "https://www.youtube.com/c/wolf_x",
                    Email = "dinupadulnith2002@gmail.com",
                    BuyMeACoffee = "https://www.buymeacoffee.com/TechWolf"
                },
                UpdatedAt = DateTime.UtcNow
            };

            await context.Profiles.AddAsync(profile, ct);
        }

        if (!await context.Experiences.AnyAsync(ct))
        {
            var experience = new Experience
            {
                Id = Guid.NewGuid(),
                Company = "D.J. Group of Companies",
                Role = "Software Development & Engineering",
                Period = "Current",
                Summary = "Contributing to business-oriented software solutions and modern digital platforms, with a focus on developing reliable, maintainable, and scalable applications.",
                AreasOfInvolvement =
                [
                    "Full-Stack Web Application Development",
                    "Enterprise Website Development",
                    "REST API Development & Integration",
                    "Backend Engineering",
                    "Database Design & Management",
                    "Application Deployment & Maintenance",
                    "System Improvements & Performance Optimization"
                ],
                RelatedProjects =
                [
                    "D.J. Trust Official Website",
                    "Web Admin Portal",
                    "Business Management & Internal Applications"
                ],
                DisplayOrder = 1,
                CreatedAt = DateTime.UtcNow
            };

            await context.Experiences.AddAsync(experience, ct);
        }

        if (!await context.Projects.AnyAsync(ct))
        {
            var projects = new List<Project>
            {
                new()
                {
                    Id = Guid.NewGuid(),
                    Title = "D.J. Trust Website",
                    Category = "Full-Stack",
                    Description = "A modern corporate web application designed to strengthen digital presence, showcase business services, and improve customer interactions.",
                    TechStack = ["React", "TypeScript", ".NET", "REST API", "SQL Server"],
                    Featured = true,
                    DisplayOrder = 1,
                    CreatedAt = DateTime.UtcNow
                },
                new()
                {
                    Id = Guid.NewGuid(),
                    Title = "Web Admin Portal",
                    Category = "Enterprise",
                    Description = "An administrative web application focused on business operations, internal workflows, data management, and enterprise functionality.",
                    TechStack = ["React", "TypeScript", "Backend APIs"],
                    Featured = true,
                    DisplayOrder = 2,
                    CreatedAt = DateTime.UtcNow
                },
                new()
                {
                    Id = Guid.NewGuid(),
                    Title = "Hotelina Microservices System",
                    Category = "Microservices",
                    Description = "A hotel management solution based on microservices architecture, focusing on independent services and scalable backend development.",
                    TechStack = ["Node.js", "Microservices", "REST APIs"],
                    Featured = true,
                    DisplayOrder = 3,
                    CreatedAt = DateTime.UtcNow
                },
                new()
                {
                    Id = Guid.NewGuid(),
                    Title = "AI-Powered HR Candidate Screening",
                    Category = "AI & ML",
                    Description = "An intelligent resume screening and role classification research system using document understanding, NLP, and semantic similarity.",
                    TechStack = ["Python", "LayoutLMv3", "SBERT", "NLP", "PostgreSQL"],
                    Featured = true,
                    DisplayOrder = 4,
                    CreatedAt = DateTime.UtcNow
                }
            };

            await context.Projects.AddRangeAsync(projects, ct);
        }

        if (!await context.Skills.AnyAsync(ct))
        {
            var categorizedSkills = new Dictionary<string, string[]>
            {
                ["Frontend Development"] = ["React", "Next.js", "Vue", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Gatsby"],
                ["Backend Development"] = ["Node.js", "Express", ".NET", "C#", "Python", "Java", "Spring"],
                ["Database Technologies"] = ["MongoDB", "PostgreSQL", "MySQL", "Firebase"],
                ["Artificial Intelligence & ML"] = ["Python", "TensorFlow", "PyTorch", "NLP", "SBERT", "LayoutLMv3", "LLMs"],
                ["Cloud, DevOps & Tools"] = ["AWS", "Docker", "Linux", "Git", "GitHub", "Postman", "Grafana", "Appwrite"],
                ["Testing & QA"] = ["Jest", "Cypress", "Selenium"],
                ["Design & Creative"] = ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Blender", "Unity", "Unreal Engine"]
            };

            var skills = new List<Skill>();
            foreach (var (category, names) in categorizedSkills)
            {
                for (var i = 0; i < names.Length; i++)
                {
                    skills.Add(new Skill
                    {
                        Id = Guid.NewGuid(),
                        Name = names[i],
                        Category = category,
                        DisplayOrder = i + 1
                    });
                }
            }

            await context.Skills.AddRangeAsync(skills, ct);
        }

        if (!await context.LearningItems.AnyAsync(ct))
        {
            var learningItems = new List<LearningItem>
            {
                new() { Id = Guid.NewGuid(), Topic = "AI & NLP", Focus = "Semantic Search, SBERT, LayoutLMv3", DisplayOrder = 1 },
                new() { Id = Guid.NewGuid(), Topic = "Architecture", Focus = "Microservices & System Design", DisplayOrder = 2 },
                new() { Id = Guid.NewGuid(), Topic = "Cloud", Focus = "AWS & Cloud Infrastructure", DisplayOrder = 3 },
                new() { Id = Guid.NewGuid(), Topic = "DevOps", Focus = "CI/CD & Deployment Automation", DisplayOrder = 4 },
                new() { Id = Guid.NewGuid(), Topic = "Security", Focus = "Secure API & Application Development", DisplayOrder = 5 },
                new() { Id = Guid.NewGuid(), Topic = "Engineering", Focus = "Scalable Enterprise Applications", DisplayOrder = 6 }
            };

            await context.LearningItems.AddRangeAsync(learningItems, ct);
        }

        if (!await context.AdminUsers.AnyAsync(ct))
        {
            var adminEmail = configuration["AdminSeed:Email"] ?? "admin@wolfx.dev";
            var preHashed = configuration["AdminSeed:PasswordHash"];
            var plainPassword = configuration["AdminSeed:Password"];

            if (string.IsNullOrWhiteSpace(preHashed) && string.IsNullOrWhiteSpace(plainPassword))
            {
                if (!isDevelopment)
                {
                    throw new InvalidOperationException(
                        "AdminSeed:Password or AdminSeed:PasswordHash must be configured in non-Development environments when no admin user exists.");
                }

                logger?.LogWarning(
                    "Skipping initial admin user seeding in Development because neither AdminSeed:Password nor AdminSeed:PasswordHash is configured.");
            }
            else
            {
                var passwordHash = !string.IsNullOrWhiteSpace(preHashed)
                    ? preHashed
                    : passwordHasher.HashPassword(plainPassword!);

                var admin = new AdminUser
                {
                    Id = Guid.NewGuid(),
                    Email = adminEmail.Trim().ToLowerInvariant(),
                    DisplayName = "K. Dinupa Dulnith",
                    PasswordHash = passwordHash,
                    Role = "Admin",
                    CreatedAt = DateTime.UtcNow
                };

                await context.AdminUsers.AddAsync(admin, ct);
            }
        }

        await context.SaveChangesAsync(ct);
    }
}
