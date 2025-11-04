using CrudAPI.Data;
using CrudAPI.DTO;
using CrudAPI.Model;
using Microsoft.AspNetCore.Mvc;

namespace CrudAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PokemonController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public PokemonController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Pokemon
        [HttpGet]
        public ActionResult<List<Pokemon>> GetPokemon()
        {
            var pokemons = _context.Pokemon.ToList();
            return Ok(pokemons);
        }

        // GET: api/Pokemon/{id}
        [HttpGet("{id}")]
        public ActionResult<Pokemon> GetPokemonById(int id)
        {
            var pokemon = _context.Pokemon.Find(id);
            if (pokemon == null)
                return NotFound("Not Found");
            return Ok(pokemon);
        }

        // POST: api/Pokemon
        [HttpPost]
        public ActionResult<Pokemon> CreatePokemon([FromForm] CreatePokemonDto createPokemonDto, IFormFile? image)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            string? imageUrl = null;
            if (image != null && image.Length > 0)
            {
                var fileName = $"{Guid.NewGuid()}_{Path.GetFileName(image.FileName)}";
                var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/Images", fileName);
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    image.CopyTo(stream);
                }
                imageUrl = $"/Images/{fileName}";
            }

            var pokemon = new Pokemon
            {
                Id = createPokemonDto.Id,
                Name = createPokemonDto.Name,
                Type1 = createPokemonDto.Type1,
                Type2 = createPokemonDto.Type2,
                Hp = createPokemonDto.Hp,
                Attack = createPokemonDto.Attack,
                Defense = createPokemonDto.Defense,
                Description = createPokemonDto.Description,
                ImageUrl = imageUrl
            };

            _context.Pokemon.Add(pokemon);
            _context.SaveChanges();

            return CreatedAtAction(nameof(GetPokemonById), new { id = pokemon.Id }, pokemon);
        }

        // PUT: api/Pokemon/{id}
        [HttpPut("{id}")]
        public IActionResult UpdatePokemon(int id, [FromForm] UpdatePokemonDto updatePokemonDto, IFormFile? image)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var existingPokemon = _context.Pokemon.Find(id);
            if (existingPokemon == null)
                return NotFound(new { Message = $"Pokemon with ID {id} not found." });

            existingPokemon.Name = updatePokemonDto.Name;
            existingPokemon.Type1 = updatePokemonDto.Type1;
            existingPokemon.Type2 = updatePokemonDto.Type2;
            existingPokemon.Hp = updatePokemonDto.Hp;
            existingPokemon.Attack = updatePokemonDto.Attack;
            existingPokemon.Defense = updatePokemonDto.Defense;
            existingPokemon.Description = updatePokemonDto.Description;

            if (image != null && image.Length > 0)
            {
                var fileName = $"{Guid.NewGuid()}_{Path.GetFileName(image.FileName)}";
                var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/Images", fileName);
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    image.CopyTo(stream);
                }
                existingPokemon.ImageUrl = $"/Images/{fileName}";
            }

            _context.SaveChanges();
            return NoContent();
        }

        // DELETE: api/Pokemon/{id}
        [HttpDelete("{id}")]
        public IActionResult DeletePokemon(int id)
        {
            var pokemon = _context.Pokemon.Find(id);
            if (pokemon == null)
                return NotFound();

            _context.Pokemon.Remove(pokemon);
            _context.SaveChangesAsync();

            return NoContent();
        }
    }
}