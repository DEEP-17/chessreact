import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function SignIn() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
  function submit(e) {
    e.preventDefault();
    const user = { username };
    localStorage.setItem('chessmaster_user', JSON.stringify(user));
    navigate('/');
  }
  return (
    <main style={{ padding: 16 }}>
      <h2>Sign In</h2>
      <form onSubmit={submit} style={{ display: 'grid', gap: 12, maxWidth: 320 }}>
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <button type="submit">Sign In</button>
      </form>
    </main>
  );
}


