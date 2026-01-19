import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axiosInstance';

const Register = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Sending registration data to the Express backend [cite: 6, 7]
      await API.post('/auth/register', form);
      alert("Registration successful! Please login.");
      navigate('/login'); // Redirect to login page after success 
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed. Try again.");
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
      <h2>Create Account</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Username" 
          required
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })} 
        />
        <input 
          type="password" 
          placeholder="Password" 
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} 
        />
        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
          Register
        </button>
      </form>

      <p style={{ marginTop: '15px' }}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default Register;