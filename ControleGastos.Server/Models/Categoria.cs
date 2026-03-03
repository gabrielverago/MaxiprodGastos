using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace ControleGastos.Server.Models;

public class Categoria
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Required]
    [StringLength(400)]
    public string Descricao { get; set; } = string.Empty;

    [Required]
    [JsonConverter(typeof(JsonStringEnumConverter))]
    public FinalidadeCategoria Finalidade { get; set; }

    [JsonIgnore]
    public virtual ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
}