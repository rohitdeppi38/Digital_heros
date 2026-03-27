"use client";

import { useState } from "react";
import { Play, Settings, RefreshCw, CheckCircle, BarChart3, AlertCircle } from "lucide-react";
import "./DrawManager.css";

export default function DrawManager() {
  const [logic, setLogic] = useState("random");
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  const runSimulation = () => {
    setIsSimulating(true);
    // Simulate API call
    setTimeout(() => {
      setSimulationResult({
        totalSubscribers: 12500,
        prizePool: 62500.00,
        tiers: [
          { tier: 5, matches: 0, prize: 25000.00, rollover: true },
          { tier: 4, matches: 12, prize: 1822.91, rollover: false },
          { tier: 3, matches: 450, prize: 34.72, rollover: false },
        ]
      });
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <div className="admin-card glass draw-manager">
      <div className="card-header">
        <div className="flex-row items-center gap-2">
          <Settings className="text-secondary" />
          <h3>Monthly Draw Engine</h3>
        </div>
        <div className="logic-switch">
          <button 
            className={logic === "random" ? "active" : ""} 
            onClick={() => setLogic("random")}
          >
            Random
          </button>
          <button 
            className={logic === "algorithmic" ? "active" : ""} 
            onClick={() => setLogic("algorithmic")}
          >
            Algorithmic
          </button>
        </div>
      </div>

      <div className="draw-controls">
        <div className="pool-info">
          <BarChart3 size={24} className="text-primary mb-2" />
          <span className="label">Estimated Pool</span>
          <span className="value">$62,500.00</span>
          <p className="description">Based on 12.5k active subscribers</p>
        </div>

        <div className="actions-vertical">
          <button className="btn-secondary" onClick={runSimulation} disabled={isSimulating}>
            {isSimulating ? <RefreshCw className="animate-spin" size={18} /> : <Play size={18} />}
            {isSimulating ? "Simulating..." : "Run Simulation"}
          </button>
          <button className="btn-primary" disabled={!simulationResult}>
            <CheckCircle size={18} />
            Publish Results
          </button>
        </div>
      </div>

      {simulationResult && (
        <div className="simulation-results fadeIn">
          <h4>Simulation Summary</h4>
          <div className="results-table">
            <div className="table-row head">
              <span>Match Tier</span>
              <span>Potential Winners</span>
              <span>Prize / Person</span>
              <span>Action</span>
            </div>
            {simulationResult.tiers.map((t: any) => (
              <div key={t.tier} className="table-row">
                <span className="font-bold">{t.tier}-Number</span>
                <span>{t.matches}</span>
                <span className="text-primary font-bold">${t.prize.toLocaleString()}</span>
                <span>
                  {t.rollover ? (
                    <span className="badge-amber">Rollover</span>
                  ) : (
                    <span className="badge-green">Pay</span>
                  )}
                </span>
              </div>
            ))}
          </div>
          <p className="footer-warning">
            <AlertCircle size={14} />
            Publishing will notify all users and lock results for the month.
          </p>
        </div>
      )}
    </div>
  );
}
