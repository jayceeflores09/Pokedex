using System.ComponentModel.DataAnnotations;

namespace CrudAPI.DTO
{
    public class CreatePokemonDto
    {
        [Required]
        public int Id { get; set; }
        [Required]
        public string Name { get; set; } = string.Empty;
        [Required]
        public string Type1 { get; set; } = string.Empty;
        public string? Type2 { get; set; } = string.Empty;
        [Required]
        public int Hp { get; set; }
        [Required]
        public int Attack { get; set; }
        [Required]
        public int Defense { get; set; }
        [Required]
        public string Description { get; set; } = string.Empty;
    }
}