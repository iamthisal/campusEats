using MenuService.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace MenuService.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }

    public DbSet<MenuItem> MenuItems => Set<MenuItem>();
}
