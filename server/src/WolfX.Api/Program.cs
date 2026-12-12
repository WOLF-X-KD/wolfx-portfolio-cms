using System.Text;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using Npgsql;
using WolfX.Api.Middleware;
using WolfX.Application;
using WolfX.Application.Interfaces;
using WolfX.Infrastructure;
using WolfX.Infrastructure.Persistence;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);

builder.Services.AddControllers();
builder.Services.AddProblemDetails();
builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "WOLF X Portfolio & CMS API",
        Version = "v1",
        Description = "Clean Architecture ASP.NET Core 10 Web API for K. Dinupa Dulnith (WOLF X)."
    });

    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Enter JWT access token"
    });
});

var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "WolfX.Api";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "WolfX.Client";
var jwtSigningKey = builder.Configuration["Jwt:SigningKey"]
    ?? throw new InvalidOperationException("Jwt:SigningKey must be configured.");

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtIssuer,
            ValidAudience = jwtAudience,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSigningKey)),
            ClockSkew = TimeSpan.FromSeconds(30)
        };
    });

builder.Services.AddAuthorization();

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>()
    ?? ["http://localhost:5173"];

builder.Services.AddCors(options =>
{
    options.AddPolicy("WolfXCors", policy =>
    {
        policy.WithOrigins(allowedOrigins)
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddPolicy("contact", httpContext =>
    {
        var clientIp = httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";
        return RateLimitPartition.GetFixedWindowLimiter(
            partitionKey: clientIp,
            factory: _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromMinutes(1),
                QueueProcessingOrder = QueueProcessingOrder.OldestFirst,
                QueueLimit = 0
            });
    });
});

var app = builder.Build();

app.UseMiddleware<GlobalExceptionHandlingMiddleware>();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "WOLF X API v1");
        c.RoutePrefix = "swagger";
    });
}
else
{
    app.UseHttpsRedirection();
}

app.UseCors("WolfXCors");
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

// Automated EF Core migrations & initial database seeding on startup
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var logger = services.GetRequiredService<ILogger<Program>>();
    try
    {
        var connectionString = app.Configuration.GetConnectionString("DefaultConnection");
        if (!string.IsNullOrWhiteSpace(connectionString))
        {
            await EnsurePostgreSqlDatabaseExistsAsync(connectionString);
        }

        var dbContext = services.GetRequiredService<WolfXDbContext>();
        var passwordHasher = services.GetRequiredService<IPasswordHasher>();
        await dbContext.Database.MigrateAsync();
        await DbSeeder.SeedAsync(
            dbContext,
            passwordHasher,
            app.Configuration,
            app.Environment.IsDevelopment(),
            logger);
        logger.LogInformation("PostgreSQL database migrated and verified successfully.");
    }
    catch (Exception ex)
    {
        logger.LogError(ex, "An error occurred while migrating or seeding the PostgreSQL database.");
        throw;
    }
}

app.Run();

static async Task EnsurePostgreSqlDatabaseExistsAsync(string rawConnectionString)
{
    var connectionString = PostgreSqlConnectionHelper.Normalize(rawConnectionString);
    var builder = new NpgsqlConnectionStringBuilder(connectionString);
    var targetDb = builder.Database;
    if (string.IsNullOrWhiteSpace(targetDb)) return;

    try
    {
        await using var testConn = new NpgsqlConnection(connectionString);
        await testConn.OpenAsync();
        return;
    }
    catch (PostgresException ex) when (ex.SqlState == "3D000")
    {
        // Target database does not exist yet (e.g. local PostgreSQL); create it via maintenance DB.
    }

    builder.Database = "postgres";
    await using var conn = new NpgsqlConnection(builder.ConnectionString);
    await conn.OpenAsync();

    await using var checkCmd = conn.CreateCommand();
    checkCmd.CommandText = "SELECT 1 FROM pg_database WHERE datname = @name";
    checkCmd.Parameters.AddWithValue("name", targetDb);
    var exists = await checkCmd.ExecuteScalarAsync();

    if (exists is null)
    {
        var safeIdentifier = $"\"{targetDb.Replace("\"", "\"\"")}\"";
        await using var createCmd = conn.CreateCommand();
        createCmd.CommandText = $"CREATE DATABASE {safeIdentifier}";
        await createCmd.ExecuteNonQueryAsync();
    }
}
