export const sharedStyles = {
  card: {
    background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.7) 0%, rgba(20, 20, 30, 0.8) 100%)',
    backdropFilter: 'blur(16px)',
    border: '2px solid transparent',
    backgroundImage: 'linear-gradient(135deg, rgba(30, 30, 46, 0.7), rgba(20, 20, 30, 0.8)), linear-gradient(135deg, #00f2fe, #4facfe)',
    backgroundOrigin: 'border-box',
    backgroundClip: 'padding-box, border-box',
    padding: '40px',
    borderRadius: '20px',
    maxWidth: '420px',
    margin: '60px auto',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(79, 172, 254, 0.15)',
    fontFamily: "'Segoe UI', sans-serif",
    color: '#fff',
    textAlign: 'center'
  },
  title: { marginTop: 0, marginBottom: '25px', color: '#4facfe', fontSize: '26px' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  input: {
    padding: '15px', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.12)',
    backgroundColor: 'rgba(15, 15, 25, 0.6)', color: '#fff', fontSize: '15px', outline: 'none'
  },
  btn: {
    padding: '15px', borderRadius: '10px', border: 'none', cursor: 'pointer',
    fontWeight: '700', textTransform: 'uppercase', transition: 'all 0.2s'
  },
  primaryBtn: { background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)', color: '#000' },
  text: { marginTop: '20px', color: '#a0a0c0', fontSize: '14px', lineHeight: '1.6' },
  link: { color: '#00f2fe', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' },
  dataBlock: { 
    background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px', 
    border: '1px solid rgba(255,255,255,0.1)', textAlign: 'left' 
  }
};