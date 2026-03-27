"use client";

import Navbar from "@/components/Navbar";
import { Trophy, HelpCircle, Calendar, Users, Award, Zap } from "lucide-react";
import "./draws.css";

const PAST_DRAWS = [
  { id: "1", date: "Feb 2026", jackpot: "$42,500", winners: 125, status: "Distributed" },
  { id: "2", date: "Jan 2026", jackpot: "$38,900", winners: 110, status: "Distributed" },
  { id: "3", date: "Dec 2025", jackpot: "$45,200", winners: 142, status: "Distributed" },
];

export default function DrawsPage() {
  return (
    <main className="draws-page">
      <Navbar />
      
      <section className="draws-hero py-20">
        <div className="container text-center">
          <div className="badge-amber mb-4">
            <Zap size={14} fill="currentColor" />
            <span>Jackpot Live</span>
          </div>
          <h1 className="text-6xl font-black text-white mb-6">Monthly Draw #14</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Our algorithmic engine selects winners across multiple tiers. 
            Every subscription fuels the pool. Every entry supports a hero.
          </p>
        </div>
      </section>

      <div className="container draws-grid">
        {/* Main Countdown & Pool Card */}
        <section className="draw-main-card glass fadeIn">
          <div className="card-header border-b border-white/5 pb-6 mb-8 flex-row justify-between items-center">
            <h3>Current Momentum</h3>
            <span className="live-pill">Live Updates</span>
          </div>
          
          <div className="pool-display mb-12">
            <div className="pool-box glass">
              <span className="label">Total Prize Pool</span>
              <span className="amount">$64,250.00</span>
            </div>
          </div>

          <div className="tiers-grid">
            <div className="tier-card glass small">
              <Trophy className="text-accent" />
              <div>
                <h4>5-Match (40%)</h4>
                <p className="pool-share">$25,700.00</p>
                <span className="tier-status">Jackpot Active</span>
              </div>
            </div>
            <div className="tier-card glass small">
              <Award className="text-secondary" />
              <div>
                <h4>4-Match (35%)</h4>
                <p className="pool-share">$22,487.50</p>
                <span className="tier-status">1,240 Qualifying</span>
              </div>
            </div>
            <div className="tier-card glass small">
              <Users className="text-primary" />
              <div>
                <h4>3-Match (25%)</h4>
                <p className="pool-share">$16,062.50</p>
                <span className="tier-status">5,820 Qualifying</span>
              </div>
            </div>
          </div>
        </section>

        {/* Sidebar: Archive & Stats */}
        <aside className="draw-sidebar">
          <div className="mini-card glass mb-6">
            <div className="flex-row items-center gap-2 mb-4">
              <Calendar size={18} className="text-primary" />
              <h4>Upcoming Schedue</h4>
            </div>
            <div className="schedule-item">
              <span className="date">April 1, 2026</span>
              <span className="event">Draw Entry Closes</span>
            </div>
            <div className="schedule-item">
              <span className="date">April 5, 2026</span>
              <span className="event">Winner Reveal</span>
            </div>
            <div className="schedule-item">
              <span className="date">April 10, 2026</span>
              <span className="event">Payout Initiation</span>
            </div>
          </div>

          <div className="mini-card glass">
            <div className="flex-row justify-between items-center mb-6">
              <h4>History</h4>
              <button className="text-xs font-bold text-primary">View All</button>
            </div>
            <div className="history-list">
              {PAST_DRAWS.map((draw) => (
                <div key={draw.id} className="history-item">
                  <div className="history-info">
                    <span className="history-date">{draw.date}</span>
                    <span className="history-jackpot">{draw.jackpot}</span>
                  </div>
                  <span className="history-winners">{draw.winners} Won</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Rules Section */}
      <section className="container py-20">
        <div className="rules-card glass p-12 text-center">
            <HelpCircle className="mx-auto mb-6 opacity-30" size={48} />
            <h2 className="text-3xl font-bold text-white mb-4">How it Works</h2>
            <div className="rules-grid">
                <div className="rule-box">
                    <h5>Algorithmic Selection</h5>
                    <p className="text-muted">Winners are selected based on a frequency-weighted score distribution across the active user base.</p>
                </div>
                <div className="rule-box">
                    <h5>Fair Play Policy</h5>
                    <p className="text-muted">All scores must be verified by admin. Fraudulent scores lead to immediate platform suspension.</p>
                </div>
                <div className="rule-box">
                    <h5>Jackpot Rollover</h5>
                    <p className="text-muted">If no user matches all 5 numbers, the 40% pool rolls over to the following month's jackpot.</p>
                </div>
            </div>
        </div>
      </section>
    </main>
  );
}
