import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Nav } from './components/Nav';
import { Home } from './pages/Home';
import { Game } from './pages/Game';
import { Stockfish } from './pages/Stockfish';
import { PassAndPlay } from './pages/PassAndPlay';
import { Evaluate } from './pages/Evaluate';
import { SignIn } from './pages/SignIn';
import { Profile } from './pages/Profile';
import { Rules } from './pages/Rules';

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
        <Route path="/stockfish" element={<Stockfish />} />
        <Route path="/pass-and-play" element={<PassAndPlay />} />
        <Route path="/evaluate" element={<Evaluate />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}


