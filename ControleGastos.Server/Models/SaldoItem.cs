using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ControleGastos.Server.Models;

public class SaldoItem<T> 
{
    public required T Item { get; set; }
    public decimal SaldoReceita { get; set; }
    public decimal SaldoDespesa { get; set; }
    public decimal Saldo => SaldoReceita - SaldoDespesa;
}