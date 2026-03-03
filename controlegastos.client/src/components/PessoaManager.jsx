import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "/api/pessoas";

const PessoaManager = () => {
    const [pessoas, setPessoas] = useState([]);
    const [nome, setNome] = useState('');
    const [idade, setIdade] = useState('');
    const [editId, setEditId] = useState(null);
    const [validated, setValidated] = useState(false);

    const fetchPessoas = async () => {
        try {
            const response = await axios.get(API_URL);
            setPessoas(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchPessoas();
    }, []);

    const handleEditClick = (p) => {
        setEditId(p.id);
        setNome(p.nome);
        setIdade(p.idade);
        setValidated(false);
    };

    const resetForm = () => {
        setEditId(null);
        setNome('');
        setIdade('');
        setValidated(false);
    };

    const handleSave = async (e) => {
        const form = e.currentTarget;
        e.preventDefault();

        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
            return;
        }

        const pessoaData = {
            id: editId ? editId : 0,
            nome,
            idade: parseInt(idade)
        };

        try {
            if (editId) {
                await axios.put(`${API_URL}/${editId}`, pessoaData);
            } else {
                await axios.post(API_URL, pessoaData);
            }
            resetForm();
            fetchPessoas();
        } catch (error) {
            console.error(error, "Erro na comunicação com a API");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Deseja excluir?")) {
            await axios.delete(`${API_URL}/${id}`);
            fetchPessoas();
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow p-4">
                <h2 className="text-center mb-4">
                    {editId ? "Editar Pessoa" : "Cadastro de Pessoas"}
                </h2>

                <form
                    noValidate
                    className={`row g-3 align-items-end mb-4 ${validated ? 'was-validated' : ''}`}
                    onSubmit={handleSave}
                >
                    <div className="col-md-5">
                        <label className="form-label fw-bold">Nome</label>
                        <input
                            className="form-control"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            maxLength="200"
                            required
                        />
                        <div className="invalid-feedback">O nome é obrigatório (máx 200 carac.).</div>
                    </div>
                    <div className="col-md-3">
                        <label className="form-label fw-bold">Idade</label>
                        <input
                            type="number"
                            className="form-control"
                            value={idade}
                            onChange={(e) => setIdade(e.target.value)}
                            min="1"
                            required
                        />
                        <div className="invalid-feedback">A idade deve ser maior que 0.</div>
                    </div>
                    <div className="col-md-4">
                        <div className="d-flex gap-2">
                            <button type="submit" className={`btn ${editId ? 'btn-success' : 'btn-primary'} w-100`}>
                                {editId ? "Salvar" : "Adicionar"}
                            </button>
                            {editId && (
                                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </div>
                </form>

                <div className="table-responsive">
                    <table className="table table-hover align-middle border">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Nome</th>
                                <th>Idade</th>
                                <th className="text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pessoas.map((p) => (
                                <tr key={p.id}>
                                    <td>{p.id}</td>
                                    <td>{p.nome}</td>
                                    <td>{p.idade}</td>
                                    <td className="text-center">
                                        <button onClick={() => handleEditClick(p)} className="btn btn-warning btn-sm me-2">Editar</button>
                                        <button onClick={() => handleDelete(p.id)} className="btn btn-danger btn-sm">Excluir</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PessoaManager;