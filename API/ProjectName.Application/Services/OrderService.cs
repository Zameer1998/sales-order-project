using Microsoft.EntityFrameworkCore;
using ProjectName.Application.Interfaces;
using ProjectName.Domain.Entities;
using ProjectName.Infrastructure.Data;

namespace ProjectName.Application.Services;
public class OrderService : IOrderService
{
    private readonly AppDbContext _db;
    public OrderService(AppDbContext db) { _db = db; }

    public async Task<List<SalesOrder>> GetAllOrdersAsync()
    {
        return await _db.SalesOrders.Include(o => o.Client).Include(o => o.Lines).ThenInclude(l => l.Item).ToListAsync();
    }

    public async Task<SalesOrder?> GetOrderAsync(int id)
    {
        return await _db.SalesOrders.Include(o => o.Client).Include(o => o.Lines).ThenInclude(l => l.Item)
            .FirstOrDefaultAsync(o => o.Id == id);
    }

    public async Task<SalesOrder> CreateOrderAsync(SalesOrder order)
    {
        _db.SalesOrders.Add(order);
        await _db.SaveChangesAsync();
        return order;
    }
}
