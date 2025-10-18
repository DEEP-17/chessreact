import { Link, NavLink } from 'react-router-dom';
import './nav.css';

export function Nav() {
  return (
    <nav className="nav">
      <div className="nav__brand">
        <Link to="/">ChessMaster</Link>
      </div>
      <div className="nav__links">
        <NavLink to="/game">Game</NavLink>
        <NavLink to="/stockfish">Stockfish</NavLink>
        <NavLink to="/pass-and-play">Pass & Play</NavLink>
        <NavLink to="/evaluate">Evaluate</NavLink>
        <NavLink to="/rules">Rules</NavLink>
        <NavLink to="/signin">Sign In</NavLink>
        <NavLink to="/profile">Profile</NavLink>
      </div>
    </nav>
  );
}


