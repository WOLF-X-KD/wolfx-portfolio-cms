using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace WolfX.Infrastructure.Persistence;

public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<WolfXDbContext>
{
    public WolfXDbContext CreateDbContext(string[] args)
    {
        var optionsBuilder = new DbContextOptionsBuilder<WolfXDbContext>();
        optionsBuilder.UseNpgsql("Host=localhost;Port=5432;Database=wolfx_portfolio;Username=postgres;Password=yourpassword");
        return new WolfXDbContext(optionsBuilder.Options);
    }
}
