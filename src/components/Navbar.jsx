import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">🎬 MovieRecs</Link>
    </nav>
  );
}

export default Navbar;