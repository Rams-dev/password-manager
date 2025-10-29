import { useState } from "react"

export default function Register({isLoading, onRegisterState}) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <>
          <div className="form-container sign-up-container">
                    <form onSubmit={ (e) => {
                        e.preventDefault()
                         onRegisterState({name,email, password})
                         }}>
                        <h1>Crea una cuenta</h1>
                        <div className="social-container">
                        </div>
                        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)}/>
                        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                        <button type="submit" disabled={isLoading} >{isLoading ? "Cargando..." : "Sign Up"}</button>
                    </form>
                </div>
        </>
    )
}