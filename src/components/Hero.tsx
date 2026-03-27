import Link from 'next/link';
import { ArrowRight, Trophy } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-badge fadeIn">
          <Trophy size={16} />
          <span>Win Monthly Prizes • Support Charities</span>
        </div>
        <h1 className="hero-title fadeIn delay-1">
          Play for <span className="gradient-text">Impact</span>,<br />
          Compete for <span className="gradient-text">Greatness</span>
        </h1>
        <p className="hero-description fadeIn delay-2">
          Track your golf scores, support world-changing charities, 
          and enter our exclusive monthly draws. Every score improves our community.
        </p>
        <div className="hero-actions fadeIn delay-3">
          <Link href="/signup" className="btn-primary">
            Start Your Mission <ArrowRight size={18} />
          </Link>
          <Link href="/draws" className="btn-outline">
            View Current Draw
          </Link>
        </div>
        
        <div className="impact-stats fadeIn delay-4">
          <div className="stat">
            <span className="stat-value">$142k+</span>
            <span className="stat-label">Raised for Charity</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-value">5,200+</span>
            <span className="stat-label">Active Heroes</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-value">$85k+</span>
            <span className="stat-label">Prizes Won</span>
          </div>
        </div>
      </div>
    </section>
  );
}
