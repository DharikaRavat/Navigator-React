import axios from 'axios';
import React, { useState } from 'react'

const Login = () => {

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  function handleSubmit(e)
  {
      e.preventDefault();

      let loginInfo = {
        email,
        password
      }

      let token = [];
      token.push(loginInfo)
      
      localStorage.setItem("token",JSON.stringify(token))


      axios.post('http://localhost:5000/user', loginInfo)
      .then((res)=>console.log(res))
      .catch((err)=>console.log(err))

  }

  return (
    <div>
        <h3>Login Page</h3>

        <form onSubmit={handleSubmit} className="navbar1">

            <input type="text" value={email} placeholder='Email' onChange={(e)=>setEmail(e.target.value)}/>
            <input type="text" value={password} placeholder='Password' onChange={(e)=>setPassword(e.target.value)}/>
            <button type="submit">Submit</button>

        </form>

    </div>
  )
}

export default Login