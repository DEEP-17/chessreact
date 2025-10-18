import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export function ProfileMenu() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    try {
      const data = localStorage.getItem('chessmaster_user');
      setUser(data ? JSON.parse(data) : null);
    } catch (_) {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  if (!user) {
    return (
      <button onClick={() => (window.location.href = '/signin')} className="sign-in-btn">
        Sign In
      </button>
    );
  }

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button onClick={() => setOpen(v => !v)} className="profile-btn">
        {user.username}
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      {open && (
        <div className="dropdown active" style={{ right: 0 }}>
          <Link to="/profile">Profile</Link>
          <button onClick={() => { localStorage.removeItem('chessmaster_user'); setUser(null); setOpen(false); }}>Logout</button>
        </div>
      )}
    </div>
  );
}


