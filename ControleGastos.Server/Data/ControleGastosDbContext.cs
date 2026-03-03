using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Server.Data
{
    public class ControleGastosDbContext : DbContext
    {
        public ControleGastosDbContext (DbContextOptions<ControleGastosDbContext> options)
            : base(options)
        {
        }

        public DbSet<ControleGastos.Server.Models.Pessoa> Pessoa { get; set; } = default!;
        public DbSet<ControleGastos.Server.Models.Categoria> Categoria { get; set; } = default!;
        public DbSet<ControleGastos.Server.Models.Transacao> Transacao { get; set; } = default!;
    }
}
