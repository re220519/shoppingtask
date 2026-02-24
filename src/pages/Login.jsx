import React from 'react';
import { useNavigate } from 'react-router-dom';
function Login() {
    const navigate=useNavigate()
    function handleLogin(){
        localStorage.setItem('isLoggedIn',"true")
navigate("/dashboard")
    }
  return (
    <>
    <h1>Login</h1>
    <button onClick={handleLogin}>click to Login</button>
    </>
  )
}

export default Login