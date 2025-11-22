using Microsoft.AspNetCore.Mvc;
using ProjectName.Application.Interfaces;
using ProjectName.Domain.Entities;

namespace ProjectName.API.Controllers;
[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly IOrderService _svc;
    public OrdersController(IOrderService svc) { _svc = svc; }

    [HttpGet]
    public async Task<IActionResult> Get() => Ok(await _svc.GetAllOrdersAsync());

    [HttpGet("{id:int}")]
    public async Task<IActionResult> Get(int id)
    {
        var order = await _svc.GetOrderAsync(id);
        if (order == null) return NotFound();
        return Ok(order);
    }

    [HttpPost]
    public async Task<IActionResult> Post([FromBody] SalesOrder order)
    {
        var created = await _svc.CreateOrderAsync(order);
        return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
    }
}
