namespace ProjectName.Domain.Entities;
public class SalesOrder
{
    public int Id { get; set; }
    public int ClientId { get; set; }
    public Client? Client { get; set; }
    public DateTime InvoiceDate { get; set; }
    public string? ReferenceNo { get; set; }
    public string? Note { get; set; }
    public List<SalesOrderLine> Lines { get; set; } = new();
}
