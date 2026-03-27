import Link from 'next/link';
import { Heart, Trophy } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link href="/" className="logo">
          <Heart className="icon-heart" />
          <span>Digital <span className="text-primary">Heroes</span></span>
        </Link>
        <div className="nav-links">
          <Link href="/charities">Charities</Link>
          <Link href="/draws">Monthly Draws</Link>
          <Link href="/about">Our Mission</Link>
        </div>
        <div className="nav-actions">
          <Link href="/login" className="login-link">Login</Link>
          <Link href="/signup" className="btn-primary">Join Now</Link>
        </div>
      </div>
    </nav>
  );
}
