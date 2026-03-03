import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TransacaoManager = () => {
    const [transacoes, setTransacoes] = useState([]);
    const [pessoas, setPessoas] = useState({});
    const [categorias, setCategorias] = useState({});
    const [listaPessoas, setListaPessoas] = useState([]);
    const [listaCategorias, setListaCategorias] = useState([]);

    const [descricao, setDescricao] = useState('');
    const [valor, setValor] = useState('');
    const [tipo, setTipo] = useState('Despesa');
    const [pessoaId, setPessoaId] = useState('');
    const [categoriaId, setCategoriaId] = useState('');
    const [validated, setValidated] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resP, resC, resT] = await Promise.all([
                    axios.get("/api/pessoas"),
                    axios.get("/api/categorias"),
                    axios.get("/api/transacoes")
                ]);

                const dictPessoas = {};
                resP.data.forEach(p => { dictPessoas[p.id] = p; });

                const dictCategorias = {};
                resC.data.forEach(c => { dictCategorias[c.id] = c; });

                setPessoas(dictPessoas);
                setCategorias(dictCategorias);
                setListaPessoas(resP.data);
                setListaCategorias(resC.data);
                setTransacoes(resT.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchData();
    }, []);

    const handleSave = async (e) => {
        const form = e.currentTarget;
        e.preventDefault();

        if (form.checkValidity() === false) {
            setValidated(true);
            return;
        }

        const valorFormatado = parseFloat(valor).toFixed(2);

        const novaTransacao = {
            descricao,
            valor: parseFloat(valorFormatado),
            tipo,
            pessoaId: parseInt(pessoaId),
            categoriaId: parseInt(categoriaId)
        };

        try {
            await axios.post("/api/transacoes", novaTransacao);
            alert("Transação salva com sucesso!");
            setDescricao('');
            setValor('');
            setValidated(false);

            const res = await axios.get("/api/transacoes");
            setTransacoes(res.data);
        } catch (error) {
            const msg = error.response?.data?.errors
                ? JSON.stringify(error.response.data.errors)
                : (error.response?.data || "Erro ao salvar");
            alert("Falha na validação: " + msg);
        }
    };

    const handleValorChange = (e) => {
        let val = e.target.value;
        if (val.includes('.') && val.split('.')[1].length > 2) {
            return;
        }
        setValor(val);
    };

    return (
        <div className="card shadow p-4">
            <h2 className="text-center mb-4">Nova Transação</h2>
            <form noValidate className={`row g-3 ${validated ? 'was-validated' : ''}`} onSubmit={handleSave}>

                <div className="col-md-6">
                    <label className="form-label fw-bold">Descrição</label>
                    <input className="form-control" value={descricao} onChange={e => setDescricao(e.target.value)} maxLength="400" required />
                </div>

                <div className="col-md-3">
                    <label className="form-label fw-bold">Valor (R$)</label>
                    <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        className="form-control"
                        value={valor}
                        onChange={handleValorChange}
                        onBlur={() => setValor(parseFloat(valor || 0).toFixed(2))}
                        required
                    />
                </div>

                <div className="col-md-3">
                    <label className="form-label fw-bold">Tipo</label>
                    <select className="form-select" value={tipo} onChange={e => setTipo(e.target.value)}>
                        <option value="Despesa">Despesa</option>
                        <option value="Receita">Receita</option>
                    </select>
                </div>

                <div className="col-md-6">
                    <label className="form-label fw-bold">Pessoa</label>
                    <select className="form-select" value={pessoaId} onChange={e => setPessoaId(e.target.value)} required>
                        <option value="">Selecione...</option>
                        {listaPessoas.map(p => (
                            <option key={p.id} value={p.id}>{p.nome} ({p.idade} anos)</option>
                        ))}
                    </select>
                </div>

                <div className="col-md-6">
                    <label className="form-label fw-bold">Categoria</label>
                    <select className="form-select" value={categoriaId} onChange={e => setCategoriaId(e.target.value)} required>
                        <option value="">Selecione...</option>
                        {listaCategorias.map(c => (
                            <option key={c.id} value={c.id}>{c.descricao} ({c.finalidade})</option>
                        ))}
                    </select>
                </div>

                <div className="col-12 mt-4 text-center">
                    <button type="submit" className="btn btn-success px-5">Salvar Transação</button>
                </div>
            </form>

            <hr className="my-5" />

            <h3 className="mb-3">Histórico de Transações</h3>
            <div className="table-responsive">
                <table className="table table-striped border">
                    <thead className="table-dark">
                        <tr>
                            <th>Descrição</th>
                            <th>Valor</th>
                            <th>Tipo</th>
                            <th>Pessoa</th>
                            <th>Categoria</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.isArray(transacoes) ? transacoes.map((t) => (
                            <tr key={t.id}>
                                <td>{t.descricao}</td>
                                <td>R$ {parseFloat(t.valor).toFixed(2)}</td>
                                <td>
                                    <span className={`badge ${t.tipo === 'Despesa' ? 'bg-danger' : 'bg-success'}`}>
                                        {t.tipo}
                                    </span>
                                </td>
                                <td>{pessoas[t.pessoaId]?.nome || "Pessoa não encontrada"}</td>
                                <td>{categorias[t.categoriaId]?.descricao || "Categoria não encontrada"}</td>
                            </tr>
                        )) : (
                            <tr><td colSpan="5" className="text-center">Carregando...</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TransacaoManager;