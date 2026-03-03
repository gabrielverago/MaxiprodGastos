import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "/api/categorias";

const CategoriaManager = () => {
    const [categorias, setCategorias] = useState([]);
    const [descricao, setDescricao] = useState('');
    const [finalidade, setFinalidade] = useState('Despesa');
    const [validated, setValidated] = useState(false);

    const fetchCategorias = async () => {
        try {
            const response = await axios.get(API_URL);
            setCategorias(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchCategorias();
    }, []);

    const handleSave = async (e) => {
        const form = e.currentTarget;
        e.preventDefault();

        if (form.checkValidity() === false) {
            setValidated(true);
            return;
        }

        const novaCategoria = { descricao, finalidade };

        try {
            await axios.post(API_URL, novaCategoria);
            setDescricao('');
            setFinalidade('Despesa');
            setValidated(false);
            fetchCategorias();
        } catch (error) {
            console.error("Erro ao salvar categoria");
        }
    };

    return (
        <div className="card shadow p-4">
            <h2 className="text-center mb-4">Cadastro de Categorias</h2>
            <form noValidate className={`row g-3 align-items-end mb-4 ${validated ? 'was-validated' : ''}`} onSubmit={handleSave}>
                <div className="col-md-6">
                    <label className="form-label fw-bold">Descrição</label>
                    <input
                        className="form-control"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        maxLength="400"
                        required
                    />
                </div>
                <div className="col-md-3">
                    <label className="form-label fw-bold">Finalidade</label>
                    <select className="form-select" value={finalidade} onChange={(e) => setFinalidade(e.target.value)}>
                        <option value="Despesa">Despesa</option>
                        <option value="Receita">Receita</option>
                        <option value="Ambas">Ambas</option>
                    </select>
                </div>
                <div className="col-md-3">
                    <button type="submit" className="btn btn-primary w-100">Adicionar</button>
                </div>
            </form>

            <table className="table table-hover border">
                <thead className="table-dark">
                    <tr>
                        <th>Id</th>
                        <th>Descrição</th>
                        <th>Finalidade</th>
                    </tr>
                </thead>
                <tbody>
                    {categorias.map((c) => (
                        <tr key={c.id}>
                            <td>{c.id}</td>
                            <td>{c.descricao}</td>
                            <td>{c.finalidade}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CategoriaManager;