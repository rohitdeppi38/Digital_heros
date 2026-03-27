import Navbar from "@/components/Navbar";
import ScoreEntry from "@/components/ScoreEntry";
import { Heart, CreditCard, Award, TrendingUp, HelpCircle } from "lucide-react";
import "./dashboard.css";

export default function Dashboard() {
  return (
    <main className="dashboard-page">
      <Navbar />
      
      <div className="container dashboard-grid">
        <header className="dashboard-intro">
          <div className="flex-row items-center gap-1 mb-2">
            <Heart size={20} className="text-primary" />
            <h4 className="text-primary uppercase font-bold text-sm tracking-widest">Active Hero</h4>
          </div>
          <h1 className="text-4xl font-extrabold text-white">Welcome back, Hero.</h1>
          <p className="text-muted text-lg mt-2">Track, win, and make an impact on the world.</p>
        </header>

        {/* Overview Stats */}
        <section className="overview-row">
          <div className="overview-card glass">
            <div className="card-top">
              <CreditCard size={20} className="text-secondary" />
              <h3>Subscription</h3>
            </div>
            <div className="card-middle">
              <span className="value">Active</span>
              <span className="sub-value">Next renewal: April 24, 2026</span>
            </div>
            <div className="card-bottom">
              <span className="plan-badge">Yearly Plan</span>
            </div>
          </div>

          <div className="overview-card glass">
            <div className="card-top">
              <Heart size={20} className="text-primary" />
              <h3>Charity Impact</h3>
            </div>
            <div className="card-middle">
              <span className="value">Tree People</span>
              <span className="sub-value">Current Contribution: 15%</span>
            </div>
            <div className="card-bottom">
              <span className="impact-raised">$284.50 Raised</span>
            </div>
          </div>

          <div className="overview-card glass">
            <div className="card-top">
              <Award size={20} className="text-accent" />
              <h3>Career Winnings</h3>
            </div>
            <div className="card-middle">
              <span className="value">$1,250.00</span>
              <span className="sub-value">Current status: Paid</span>
            </div>
            <div className="card-bottom">
              <span className="winnings-badge">3 Wins Total</span>
            </div>
          </div>
        </section>

        {/* Main Dashboard Layout */}
        <div className="dashboard-main">
          {/* Left Column: Scores */}
          <div className="dashboard-left">
            <ScoreEntry />
          </div>

          {/* Right Column: Mini Cards */}
          <div className="dashboard-right">
            <div className="mini-card glass">
              <div className="flex-row justify-between items-center mb-4">
                <span className="card-tag secondary">Participation</span>
                <HelpCircle size={14} className="muted" />
              </div>
              <h4>Next Monthly Draw</h4>
              <div className="countdown mt-2">
                <div className="countdown-item">
                  <span>12</span>
                  <small>Days</small>
                </div>
                <div className="countdown-item">
                  <span>08</span>
                  <small>Hours</small>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted">Entries close on April 1st, 2026. Keep your scores updated!</p>
            </div>

            <div className="mini-card glass accent-card">
              <div className="flex-row justify-between items-center mb-4">
                <span className="card-tag accent">Leaderboard</span>
                <TrendingUp size={14} className="muted" />
              </div>
              <h4>Top Community Impact</h4>
              <div className="leader-list mt-4">
                <div className="leader-item">
                  <div className="leader-rank">01</div>
                  <div className="leader-name">John D.</div>
                  <div className="leader-score">$5,200</div>
                </div>
                <div className="leader-item">
                  <div className="leader-rank">02</div>
                  <div className="leader-name">Sarah M.</div>
                  <div className="leader-score">$4,850</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
