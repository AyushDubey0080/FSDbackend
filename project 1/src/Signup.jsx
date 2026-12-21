import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sharedStyles } from './SharedStyles';

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ user: '', email: '', phone: '', pass: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registered:', formData);
    navigate('/login'); 
  };

  return (
    <div style={sharedStyles.card}>
      <h3 style={sharedStyles.title}>Sign Up</h3>
      <form onSubmit={handleSubmit} style={sharedStyles.form}>
        <input style={sharedStyles.input} type="text" placeholder="Username" required 
          onChange={e => setFormData({...formData, user: e.target.value})} />
        <input style={sharedStyles.input} type="email" placeholder="Email" required 
          onChange={e => setFormData({...formData, email: e.target.value})} />
        <input style={sharedStyles.input} type="tel" placeholder="Phone Number" required 
          onChange={e => setFormData({...formData, phone: e.target.value})} />
        <input style={sharedStyles.input} type="password" placeholder="Password" required 
          onChange={e => setFormData({...formData, pass: e.target.value})} />
        
        <button type="submit" style={{...sharedStyles.btn, ...sharedStyles.primaryBtn}}>Register</button>
      </form>
      <p style={sharedStyles.text}>
        Already a registered user? <br/>
        <span style={sharedStyles.link} onClick={() => navigate('/login')}>Login here</span>
      </p>
    </div>
  );
}