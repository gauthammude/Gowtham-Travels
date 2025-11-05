import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../style/Register.css';

const Register = () => {
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate(); // <- useNavigate hook

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://127.0.0.1:8000/api/register/", form);
            setMessage('Registration Successful! Redirecting to login...');
            
            // Redirect to login after 1 second
            setTimeout(() => {
                navigate('/login'); // Your login route
            }, 1000);

        } catch (error) {
            setMessage('Registration Failed: ' + (error.response?.data?.username || error.message));
        }
    };

    return (
        <div className="register-div">
            <form className="register-form" onSubmit={handleSubmit}>
                <div className="div-form">
                    <label className="regis-username">Username</label>
                    <input type="text" name='username' value={form.username} onChange={handleChange}/><br/>

                    <label className="regis-email">Email</label>
                    <input type="email" name='email' value={form.email} onChange={handleChange}/><br/>

                    <label className="regis-password">Password</label>
                    <input type="password" name='password' value={form.password} onChange={handleChange}/><br/>

                    <button className="regis-button" type="submit">Register</button>
                    {message && <p>{message}</p>}
                </div>
            </form>
        </div>
    );
};

export default Register;
