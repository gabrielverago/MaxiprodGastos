import { useState } from 'react';
import PessoaManager from './components/PessoaManager';
import CategoriaManager from './components/CategoriaManager';
import TransacaoManager from './components/TransacaoManager';
import SaldoPessoas from './components/SaldoPessoas';
import SaldoCategorias from './components/SaldoCategorias';
import './App.css';

function App() {
    const [tela, setTela] = useState('pessoas');

    return (
        <div className="min-vh-100 bg-light">
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm mb-4">
                <div className="container">
                    <div className="navbar-nav">
                        <button
                            className={`nav-link btn btn-link ${tela === 'pessoas' ? 'active fw-bold' : ''}`}
                            onClick={() => setTela('pessoas')}
                        >
                            Pessoas
                        </button>
                        <button
                            className={`nav-link btn btn-link ${tela === 'categorias' ? 'active fw-bold' : ''}`}
                            onClick={() => setTela('categorias')}
                        >
                            Categorias
                        </button>
                        <button
                            className={`nav-link btn btn-link ${tela === 'transacoes' ? 'active fw-bold' : ''}`}
                            onClick={() => setTela('transacoes')}
                        >
                            Transações
                        </button>
                        <button
                            className={`nav-link btn btn-link ${tela === 'saldoPessoas' ? 'active fw-bold' : ''}`}
                            onClick={() => setTela('saldoPessoas')}
                        >
                            Saldo por Pessoa
                        </button>
                        <button
                            className={`nav-link btn btn-link ${tela === 'saldoPessoas' ? 'active fw-bold' : ''}`}
                            onClick={() => setTela('saldoCategorias')}
                        >
                            Saldo por Categoria
                        </button>
                    </div>
                </div>
            </nav>

            <div className="container">
                {tela === 'pessoas' && <PessoaManager />}
                {tela === 'categorias' && <CategoriaManager />}
                {tela === 'transacoes' && <TransacaoManager />}
                {tela === 'saldoPessoas' && <SaldoPessoas />}
                {tela === 'saldoCategorias' && <SaldoCategorias />}
            </div>
        </div>
    );
}

export default App;