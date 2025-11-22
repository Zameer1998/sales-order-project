using ProjectName.Domain.Entities;

namespace ProjectName.Application.Interfaces;
public interface IOrderService
{
    Task<List<SalesOrder>> GetAllOrdersAsync();
    Task<SalesOrder?> GetOrderAsync(int id);
    Task<SalesOrder> CreateOrderAsync(SalesOrder order);
}
