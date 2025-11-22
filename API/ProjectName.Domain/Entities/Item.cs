namespace ProjectName.Domain.Entities;
public class Item
{
    public int Id { get; set; }
    public string Code { get; set; } = null!;
    public string Description { get; set; } = null!;
    public decimal Price { get; set; }
}
