using ControleGastos.Server.Data;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace ControleGastos.Server.Models;

public class Transacao : IValidatableObject
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Required]
    [StringLength(400)]
    public string Descricao { get; set; } = string.Empty;

    [Required]
    [Range(0.01, double.MaxValue, ErrorMessage = "O valor deve ser positivo.")]
    public decimal Valor { get; set; }

    [Required]
    [JsonConverter(typeof(JsonStringEnumConverter))]
    public TipoTransacao Tipo { get; set; }

    [Required]
    public int CategoriaId { get; set; }

    [ForeignKey("CategoriaId")]
    public Categoria? Categoria { get; set; }

    [Required]
    public int PessoaId { get; set; }

    [ForeignKey("PessoaId")]
    public Pessoa? Pessoa { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        var db = (ControleGastosDbContext)validationContext.GetService(typeof(ControleGastosDbContext))!;

        var pessoa = db.Pessoa.Find(PessoaId);
        var categoria = db.Categoria.Find(CategoriaId);

        if (pessoa != null && categoria != null)
        {
            if (pessoa.Idade < 18 && Tipo == TipoTransacao.Receita)
            {
                yield return new ValidationResult("Menores de idade só podem registrar despesas.", new[] { nameof(Tipo) });
            }

            if (categoria.Finalidade != FinalidadeCategoria.Ambas)
            {
                if (Tipo.ToString() != categoria.Finalidade.ToString())
                {
                    yield return new ValidationResult($"A categoria selecionada é apenas para {categoria.Finalidade}.", new[] { nameof(CategoriaId) });
                }
            }
        }
    }
}