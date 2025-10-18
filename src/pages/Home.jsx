import './home.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProfileMenu } from '../components/ProfileMenu';

export function Home() {
  const [piece, setPiece] = useState('♔');
  const navigate = useNavigate();

  useEffect(() => {
    const chessPieces = ['♔', '♕', '♖', '♗', '♘', '♙'];
    let index = 0;
    const id = setInterval(() => {
      index = (index + 1) % chessPieces.length;
      setPiece(chessPieces[index]);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  function handlePlayNow() {
    try {
      const data = localStorage.getItem('chessmaster_user');
      const user = data ? JSON.parse(data) : null;
      navigate(user ? '/game' : '/signin');
    } catch (_) {
      navigate('/signin');
    }
  }

  return (
    <div>
      <header>
        <div className="container header-content">
          <div className="logo">
            <svg xmlns="http://www.w3.org/2000/svg" className="crown-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7m3 16h14"/></svg>
            <span>ChessMaster</span>
          </div>
          <nav>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <div className="auth-container" style={{ position: 'relative' }}>
            <ProfileMenu />
          </div>
        </div>
      </header>
      <section className="hero">
        <div className="hero-bg">
          <img src="https://4kwallpapers.com/images/walls/thumbs_3t/16638.jpg" alt="Chess Background" />
        </div>
        <div className="container hero-content">
          <div id="chess-piece" className="chess-piece">{piece}</div>
          <h1>Welcome to ChessMaster</h1>
          <p>Experience the royal game like never before with advanced AI, interactive lessons, and global multiplayer.</p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={handlePlayNow}>Play Now</button>
            <button className="secondary-btn" onClick={() => navigate('/rules')}>Learn More</button>
          </div>
          <div className="scroll-indicator">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
      </section>
      <section id="features" className="features">
        <div className="container">
          <h2>Why Choose <span className="highlight">ChessMaster</span></h2>
          <div className="feature-cards">
            <a href="/stockfish" className="feature-card" style={{ backgroundImage: "url('https://4kwallpapers.com/images/walls/thumbs_3t/16659.png')" }}>
              <div className="feature-card-content">
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313-12.454z"></path><path d="M17 4a2 2 0 0 0 2 2a2 2 0 0 0-2 2a2 2 0 0 0-2-2a2 2 0 0 0 2-2"></path><path d="M19 11h2m-1-1v2"></path></svg>
                </div>
                <h3>Advanced AI</h3>
                <p>Challenge yourself against our state-of-the-art chess engine powered by advanced machine learning algorithms.</p>
              </div>
            </a>
            <a href="/evaluate" className="feature-card" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1471&q=80')" }}>
              <div className="feature-card-content">
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path></svg>
                </div>
                <h3>Evaluate Your Games</h3>
                <p>Master chess strategies through our comprehensive library of interactive lessons and daily puzzles.</p>
              </div>
            </a>
            <a href="/pass-and-play" className="feature-card" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&w=1458&q=80')" }}>
              <div className="feature-card-content">
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </div>
                <h3>Pass and Play</h3>
                <p>Connect with players worldwide, participate in tournaments, and climb the global leaderboard.</p>
              </div>
            </a>
          </div>
        </div>
      </section>
      <section id="about" className="about">
        <div className="container">
          <h2>About ChessMaster</h2>
          <p className="about-text">
            ChessMaster is more than just a chess platform - it's a comprehensive ecosystem designed to help players of all levels master the royal game.
          </p>
          <div className="stats">
            <div className="stat-card"><div className="stat-number">1M+</div><div className="stat-label">Active Players</div></div>
            <div className="stat-card"><div className="stat-number">50K+</div><div className="stat-label">Daily Matches</div></div>
            <div className="stat-card"><div className="stat-number">100+</div><div className="stat-label">Grandmasters</div></div>
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="container">
          <h2>Ready to Begin Your Journey?</h2>
          <p>Join thousands of players worldwide and start your chess mastery today.</p>
          <button className="primary-btn" onClick={handlePlayNow}>Get Started Now</button>
        </div>
      </section>
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="logo">
              <svg xmlns="http://www.w3.org/2000/svg" className="crown-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7m3 16h14"/></svg>
              <span>ChessMaster</span>
            </div>
            <div className="social-links">
              <a href="#" className="social-icon">Twitter</a>
              <a href="#" className="social-icon">X</a>
              <a href="#" className="social-icon">Facebook</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} ChessMaster. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


