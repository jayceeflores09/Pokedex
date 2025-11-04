using CrudAPI.Model;
using Microsoft.EntityFrameworkCore;

namespace CrudAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // DbSet for the Pokemon table
        public DbSet<Pokemon> Pokemon { get; set; }
    }
}
