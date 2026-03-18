import React from "react"
import { useNavigate } from "react-router-dom"

function Login(){

const navigate=useNavigate()

function login(){
navigate("/home")
}

return(

<div className="container mt-5">
<center>
<h2>Login</h2>
<input 
  className="form-control mb-2" 
  placeholder="Email"
  style={{width:"200px", height:"40px" ,color:"green"}}
/>

<input 
  type="password" 
  className="form-control mb-2" 
  placeholder="Password"
  style={{width:"200px", height:"40px"}}
/>

<button className="btn btn-danger"  style={{width:"100px", height:"40px"}}onClick={login}>
Login
</button>
</center>
</div>

)
}

export default Login