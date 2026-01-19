import React, { useState } from 'react';
import API from '../api/axiosInstance';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [form, setForm] = useState({ username: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/auth/register', form);
            alert("Registration successful! Please login.");
            navigate('/login');
        } catch (err) {
            alert("Registration Failed: " + (err.response?.data?.msg || "Error"));
        }
    };

    return (
        <div className="container">
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Username" 
                    onChange={(e) => setForm({...form, username: e.target.value})} 
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    onChange={(e) => setForm({...form, password: e.target.value})} 
                    required 
                />
                <button type="submit">Register</button>
            </form>
            <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
    );
};

export default Register;