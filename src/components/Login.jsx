import React, { useState } from 'react'
import axios from 'axios'
import '../style/Login.css';

const Login = ({ onLogin }) => {
  const [form, setForm] = useState({ username: '', password: '' })
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/login/', form)
      setMessage('Login Success')
      if (onLogin) {
        onLogin(response.data.token, response.data.user_id)
      }
      // Redirect after successful login
      window.location.href = 'http://localhost:5173/'
    } catch (error) {
      setMessage('Login Failed')
    }
  }

  return (
    <div class="login-div">
      <form class="login-form "onSubmit={handleSubmit}>
        <div class="div-label"> 
          <label class="login-username">Username</label>
          <input 
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
          /><br />
          <label>Password</label>
          <input class="login-password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          /><br />
          <button class="login-button" type="submit">Login</button>
          {message && <p>{message}</p>}
        </div>
      </form>
    </div>
  )
}

export default Login
