import styles from './Login.module.css';
import {FaUser, FaLock} from "react-icons/fa";
import { useState } from 'react';

function Login(){

    const [username, setUsername] = useState("");
    const [password, setPassaword] = useState("");
    const handleSubmit = (event) => {
        event.preventDefault();
  /* APENAS TESTE DE CONFIRMAÇÂO */     
   alert("Enviado os dados: " + username + " - " + password);
    };

    return(
        <div className={styles.tela}>
            <div className={styles.container}>
                <form onSubmit={handleSubmit} >
                    <h1>Acesso ao Sistema</h1>
                        <div className={styles.texto}>
                            <input type="email" placeholder="E-mail" onChange={(e) => setUsername(e.target.value)} />
                            <FaUser className={styles.icon} />
                        </div>
                        <div className={styles.texto}>
                            <input type="password" placeholder='Senha' onChange={(e) => setPassaword(e.target.value)}/>
                            <FaLock className={styles.icon} />
                        </div>

                        <div className={styles.recallforget}>
                            <label>
                                <input type="checkbox" />
                                Lembrar Senha
                            </label>
                            <a href="/forgot-password">Esqueceu a senha?</a>
                        </div>

                        <button>Login</button>

                        <div className={styles.registrar}>
                            <p>
                                <a href="/registrar">Registrar</a>
                            </p>
                        </div>
                </form>
            </div>
       </div> 
    )
}

export default Login;