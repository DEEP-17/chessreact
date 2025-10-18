import { useEffect, useState } from 'react';

export function Profile() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    try {
      const data = localStorage.getItem('chessmaster_user');
      setUser(data ? JSON.parse(data) : null);
    } catch (_) { setUser(null); }
  }, []);
  return (
    <main style={{ padding: 16 }}>
      <h2>Profile</h2>
      {user ? (
        <div>
          <p>Username: {user.username}</p>
        </div>
      ) : (
        <p>Not signed in.</p>
      )}
    </main>
  );
}


