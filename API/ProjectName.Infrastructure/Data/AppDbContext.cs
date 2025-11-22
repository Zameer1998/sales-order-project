using Microsoft.EntityFrameworkCore;
using ProjectName.Domain.Entities;

namespace ProjectName.Infrastructure.Data;
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> opts) : base(opts) { }

    public DbSet<Client> Clients => Set<Client>();
    public DbSet<Item> Items => Set<Item>();
    public DbSet<SalesOrder> SalesOrders => Set<SalesOrder>();
    public DbSet<SalesOrderLine> SalesOrderLines => Set<SalesOrderLine>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        // small seed data for demo
        modelBuilder.Entity<Client>().HasData(
            new Client { Id = 1, Name = "Acme Corp", Address1 = "123 Main St", Suburb = "Colombo", State = "WP", PostCode = "10000" }
        );
        modelBuilder.Entity<Item>().HasData(
            new Item { Id = 1, Code = "ITM-001", Description = "Widget A", Price = 10m },
            new Item { Id = 2, Code = "ITM-002", Description = "Widget B", Price = 25m }
        );
    }
}
