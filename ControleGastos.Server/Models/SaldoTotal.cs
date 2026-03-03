namespace ControleGastos.Server.Models;

public class SaldoTotal<T> where T : class
{
    public decimal TotalReceita => Itens.Sum(i => i.SaldoReceita);
    public decimal TotalDespesa => Itens.Sum(i => i.SaldoDespesa);
    public decimal Total => Itens.Sum(i => i.Saldo);

    public List<SaldoItem<T>> Itens { get; set; } = new List<SaldoItem<T>>();
}