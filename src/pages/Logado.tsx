import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./Logado.css";

function Logado() {

    const navigate = useNavigate();
    const [usuario, setUsuario] = useState<any>();

    useEffect(() => {
        buscarUsuario();
    }, []);

    async function buscarUsuario() {
        const response = await axios.get(
            "http://localhost:3000/usuario"
        );

        setUsuario(response.data);
    }

    function sair() {
        navigate("/");
    }

    return (
        <div className="container">
            <div className="dashboard">

                <div className="topo">
                    <h1>Área Logada</h1>
                    <button onClick={sair}>Sair</button>
                </div>

                {usuario && (
                    <div className="info">

                        <h2>Nome: {usuario.nome}</h2>

                        <h2>Email: {usuario.email}</h2>

                    </div>
                )}

            </div>
        </div>
    );
}

export default Logado;