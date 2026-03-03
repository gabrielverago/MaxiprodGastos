import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SaldoPessoas = () => {
    const [dadosApi, setDadosApi] = useState({ totalReceita: 0, totalDespesa: 0, total: 0, itens: [] });

    const fetchData = async () => {
        try {
            const response = await axios.get("/api/pessoas/saldoTotal");
            setDadosApi(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="container mt-5">
            <div className="card shadow p-4">
                <h2 className="text-center mb-4">Consulta Saldo por Pessoa</h2>

                <div className="table-responsive">
                    <table className="table table-hover align-middle border">
                        <thead className="table-dark text-center">
                            <tr>
                                <th>Nome</th>
                                <th>Idade</th>
                                <th>Receita</th>
                                <th>Despesa</th>
                                <th>Saldo</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.isArray(dadosApi.itens) && dadosApi.itens.map((row) => (
                                <tr key={row.item.id}>
                                    <td>{row.item.nome}</td>
                                    <td className="text-center">{row.item.idade}</td>
                                    <td className="text-end">
                                        R$ {(row.saldoReceita ?? 0).toFixed(2)}
                                    </td>
                                    <td className="text-end">
                                        R$ {(row.saldoDespesa ?? 0).toFixed(2)}
                                    </td>
                                    <td className={`text-end fw-bold ${(row.saldo ?? 0) < 0 ? 'text-danger' : 'text-success'}`}>
                                        R$ {(row.saldo ?? 0).toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot className="table-secondary fw-bold">
                            <tr>
                                <td colSpan="2" className="text-end">TOTAL:</td>
                                <td className="text-success text-end">
                                    R$ {(dadosApi.totalReceita ?? 0).toFixed(2)}
                                </td>
                                <td className="text-danger text-end">
                                    R$ {(dadosApi.totalDespesa ?? 0).toFixed(2)}
                                </td>
                                <td className={`text-end ${(dadosApi.total ?? 0) < 0 ? 'text-danger' : 'text-success'}`}>
                                    R$ {(dadosApi.total ?? 0).toFixed(2)}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SaldoPessoas;