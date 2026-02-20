import React from 'react'
import './Login.css'

const Login = () => {

  const clickMe = () =>{
    alert("Hiiii")
  }

  return (
    <div>
      <h1>Login page</h1>
      <button onClick={clickMe}>Click Me</button>
    </div>
  )
}

export default Login
