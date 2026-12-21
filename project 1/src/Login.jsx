import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sharedStyles } from './SharedStyles';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', pass: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Logging in:', formData);
    navigate('/dashboard'); 
  };

  return (
    <div style={sharedStyles.card}>
      <h3 style={sharedStyles.title}>Login</h3>
      <form onSubmit={handleSubmit} style={sharedStyles.form}>
        <input style={sharedStyles.input} type="email" placeholder="Email" required 
          onChange={e => setFormData({...formData, email: e.target.value})} />
        <input style={sharedStyles.input} type="password" placeholder="Password" required 
          onChange={e => setFormData({...formData, pass: e.target.value})} />
        
        <button type="submit" style={{...sharedStyles.btn, ...sharedStyles.primaryBtn}}>Secure Login</button>
      </form>
      <p style={sharedStyles.text}>
        New user? <br/>
        <span style={sharedStyles.link} onClick={() => navigate('/signup')}>Register here</span>
      </p>
    </div>
  );
}