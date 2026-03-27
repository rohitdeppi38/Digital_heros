"use client";

import { useState } from "react";
import { Plus, Trash2, Calendar, Target } from "lucide-react";
import "./ScoreEntry.css";

interface Score {
  id: string;
  score: number;
  date: string;
}

export default function ScoreEntry() {
  const [scores, setScores] = useState<Score[]>([
    { id: "1", score: 32, date: "2024-03-20" },
    { id: "2", score: 38, date: "2024-03-15" },
    { id: "3", score: 29, date: "2024-03-10" },
    { id: "4", score: 41, date: "2024-03-05" },
    { id: "5", score: 35, date: "2024-02-28" },
  ]);

  const [newScore, setNewScore] = useState("");
  const [newDate, setNewDate] = useState("");

  const handleAddScore = () => {
    if (!newScore || !newDate) return;
    const scoreVal = parseInt(newScore);
    if (scoreVal < 1 || scoreVal > 45) return;

    const entry: Score = {
      id: Math.random().toString(36).substr(2, 9),
      score: scoreVal,
      date: newDate
    };

    // Rolling 5 logic: Replace oldest (last in array if sorted by date)
    // Here we just keep latest 5
    const updatedScores = [entry, ...scores].slice(0, 5);
    setScores(updatedScores);
    setNewScore("");
    setNewDate("");
  };

  return (
    <div className="score-entry-card glass">
      <div className="card-header">
        <div className="header-info">
          <Target className="text-primary" />
          <h3>Golf Performance</h3>
        </div>
        <span className="badge">Stableford Format</span>
      </div>

      <div className="score-form">
        <div className="input-group">
          <label>Score (1-45)</label>
          <input 
            type="number" 
            placeholder="36" 
            min="1" 
            max="45"
            value={newScore}
            onChange={(e) => setNewScore(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label>Date</label>
          <input 
            type="date" 
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
          />
        </div>
        <button className="btn-primary add-btn" onClick={handleAddScore}>
          <Plus size={18} />
          <span>Add Score</span>
        </button>
      </div>

      <div className="score-list">
        <div className="score-list-header">
          <span>Date</span>
          <span>Score</span>
          <span>Status</span>
        </div>
        {scores.map((s, idx) => (
          <div key={s.id} className="score-row fadeIn" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="score-date">
              <Calendar size={14} className="muted" />
              <span>{s.date}</span>
            </div>
            <div className="score-val">{s.score}</div>
            <div className="score-status">
              {idx === 0 ? <span className="latest">Latest</span> : <span className="verified">Verified</span>}
            </div>
          </div>
        ))}
      </div>
      
      <p className="footer-note">Only your latest 5 scores are active for the monthly draw.</p>
    </div>
  );
}
