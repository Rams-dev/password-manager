import { useState } from "react"
import { useFormStatus } from "react-dom";
import Register from "./register";

export default function Login({isLoading, handleLogin, handleSignUp}) {
    const [isLoadingRegister, setisLoadingRegister] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    function handleRegister(data){
        setisLoadingRegister(true);
        console.log(data);
        container.classList.remove("right-panel-active")
        
    }

    return (
        <>
            <div className="container" id="container">
                
                <Register isLoading={isLoadingRegister} onRegisterState={handleRegister}/>
                
                <div className="form-container sign-in-container">
                    <form onSubmit={handleLogin} >
                        <h1>Login</h1>
                        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                        <a href="#">¿Olvidaste tu contraseña?</a>
                        <button type="submit">Ingresar</button>
                    </form>
                </div>
                <div className="overlay-container">
                    <div className="overlay">
                        <div className="overlay-panel overlay-left">
                            {/* <h1>Welcome Back!</h1>
                            <p>To keep connected with us please login with your personal info</p> */}
                            <button className="ghost" id="signIn" onClick={() =>  container.classList.remove("right-panel-active")}>Ingresar</button>
                        </div>
                        <div className="overlay-panel overlay-right">
                            <h1>Si aun no te has registrado</h1>
                            <p>ingresa tus datos para crear tu cuenta</p>
                            <button className="ghost" id="signUp" onClick={() =>  container.classList.add("right-panel-active")}>Registrame</button>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}