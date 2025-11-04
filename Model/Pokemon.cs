namespace CrudAPI.Model
{
    public class Pokemon
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Type1 { get; set; } = string.Empty;
        public string? Type2 { get; set; } = string.Empty;
        public int Hp { get; set; }
        public int Attack { get; set; }
        public int Defense { get; set; }
        public string Description { get; set; } = string.Empty;
        public string? ImageUrl { get; set; } = string.Empty;
    }
}