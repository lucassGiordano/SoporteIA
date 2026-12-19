import { useState } from "react";

function Login({ onLoginSuccess }) {

    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handdleLogin = (e) => {
        e.preventDefault();
        const data = {
            username: username,
            password: password
        }
        console.log(data);
        fetch('http://localhost:3000/api/login',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body:JSON.stringify(data)
        })
            .then(response => response.json())
            .then(result => {
            if (result.token) {
    
          localStorage.setItem('token', result.token);
          console.log('¡Login exitoso! Token guardado:', result.token);

    
          if (onLoginSuccess) {
            onLoginSuccess(result.token);
          }
        } else {
          setErrorMessage('Usuario o contraseña incorrectos');
        }
      })
        .catch(err => {
        console.error('Error en login:', err);
        setErrorMessage('Error al conectar con el servidor');
      });
    }

    return (
    <div>
      <form onSubmit={handdleLogin}>
        <h2>Iniciar Sesión</h2>

        {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

        <div>
          <label>Username</label>
          <input 
            value={username}
            onChange={(e) => setUsername(e.target.value)} 
            type="text" 
          />
        </div>

        <div>
          <label>Password</label>
          <input 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            type="password" 
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;