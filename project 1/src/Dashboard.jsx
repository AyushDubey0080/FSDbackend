import { useNavigate } from 'react-router-dom';
import { sharedStyles } from './SharedStyles';
export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{...sharedStyles.card, maxWidth: '600px'}}>
      
      {/* Top Header & Logout aligned like the sketch */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ margin: 0, color: '#4facfe' }}>Welcome user!</h2>
        <button 
          onClick={() => navigate('/login')} 
          style={{...sharedStyles.btn, background: 'transparent', border: '1px solid #ff4b4b', color: '#ff4b4b', padding: '8px 16px', flex: 'none'}}>
          Logout
        </button>
      </div>

      {/* The 3 blocks from the whiteboard sketch */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={sharedStyles.dataBlock}>
          <h4>System Message</h4>
          <p>Hey Ayush this side, how are you doing?</p>
        </div>
        <div style={sharedStyles.dataBlock}>
           <h4>Recent Activity</h4>
           <p>No recent login activity detected.</p>
        </div>
        <div style={sharedStyles.dataBlock}>
           <h4>Account Status</h4>
           <p>Active and securely connected.</p>
        </div>
      </div>
    </div>
  );
}