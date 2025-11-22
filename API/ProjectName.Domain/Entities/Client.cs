namespace ProjectName.Domain.Entities;
public class Client
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
    public string Address1 { get; set; } = string.Empty;
    public string Address2 { get; set; } = string.Empty;
    public string Suburb { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
    public string PostCode { get; set; } = string.Empty;
}
