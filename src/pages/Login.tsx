import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

import './Login.css';

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function login() {

        const usuario = {
            email,
            senha
        };

        const response = await axios.post(
            'http://localhost:3000/login',
            usuario
        );

        alert(response.data);

        if (response.data) {
            navigate('/logado');
        }
    }

    return (
        <div className="container">

            <div className="card">

                <h1>Bem-vindo</h1>

                <p>Faça login para acessar o sistema</p>

                <input
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    placeholder="Senha"
                    type="password"
                    onChange={(e) => setSenha(e.target.value)}
                />

                <button onClick={login}>
                    Entrar
                </button>

                <Link to="/cadastro">
                    Criar Conta
                </Link>

            </div>

        </div>
    );
}

export default Login;