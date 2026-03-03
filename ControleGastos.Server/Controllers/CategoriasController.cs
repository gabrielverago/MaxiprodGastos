using ControleGastos.Server.Data;
using ControleGastos.Server.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoriasController : ControllerBase
    {
        private readonly ControleGastosDbContext _context;

        public CategoriasController(ControleGastosDbContext context)
        {
            _context = context;
        }

        // GET: api/Categorias/saldoTotal
        [HttpGet("saldoTotal")]
        public async Task<ActionResult<SaldoTotal<Categoria>>> GetSaldoTotalCategorias()
        {
            var itens = await _context.Categoria
                .Select(x => new SaldoItem<Categoria>
                {
                    Item = x,
                    SaldoReceita = x.Transacoes.Where(x => x.Tipo == TipoTransacao.Receita).Sum(r => r.Valor),
                    SaldoDespesa = x.Transacoes.Where(x => x.Tipo == TipoTransacao.Despesa).Sum(d => d.Valor)
                }).ToListAsync();

            return new SaldoTotal<Categoria>
            {
                Itens = itens
            };
        }

        // GET: api/Categorias
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Categoria>>> GetCategoria()
        {
            return await _context.Categoria.ToListAsync();
        }

        // GET: api/Categorias/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Categoria>> GetCategoria(int id)
        {
            var categoria = await _context.Categoria.FindAsync(id);

            if (categoria == null)
            {
                return NotFound();
            }

            return categoria;
        }


        // POST: api/Categorias
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Categoria>> PostCategoria(Categoria categoria)
        {
            _context.Categoria.Add(categoria);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetCategoria", new { id = categoria.Id }, categoria);
        }

        // DELETE: api/Categorias/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCategoria(int id)
        {
            var categoria = await _context.Categoria.FindAsync(id);
            if (categoria == null)
            {
                return NotFound();
            }

            _context.Categoria.Remove(categoria);
            await _context.SaveChangesAsync();

            return NoContent();
        }

    }
}
