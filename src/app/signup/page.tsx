"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Trophy, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import "./signup.css";

const CHARITIES = [
  { id: "1", name: "Water.org", description: "Safe water for everyone." },
  { id: "2", name: "Tree People", description: "Urban forestry and environment." },
  { id: "3", name: "Crisis Text Line", description: "Mental health support." },
  { id: "4", name: "World Food Program", description: "Ending global hunger." },
];

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    plan: "monthly",
    charityId: "",
    charityPct: 10,
  });

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  return (
    <main className="signup-page">
      <div className="signup-container glass">
        <div className="signup-sidebar">
          <div className="logo-small">
            <Heart className="text-primary" />
            <span>Digital Heroes</span>
          </div>
          
          <div className="step-indicator">
            <div className={`step-item ${step >= 1 ? "active" : ""}`}>
              <div className="step-number">1</div>
              <span>Account</span>
            </div>
            <div className={`step-item ${step >= 2 ? "active" : ""}`}>
              <div className="step-number">2</div>
              <span>Plan</span>
            </div>
            <div className={`step-item ${step >= 3 ? "active" : ""}`}>
              <div className="step-number">3</div>
              <span>Charity</span>
            </div>
          </div>
          
          <div className="sidebar-quote">
            <Trophy className="text-accent" />
            <p>"Your journey to impact starts here. Every score counts."</p>
          </div>
        </div>

        <div className="signup-content">
          {step === 1 && (
            <div className="step-content fadeIn">
              <h2>Create Account</h2>
              <p className="muted">Start your hero journey today.</p>
              
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              
              <div className="form-group">
                <label>Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
              
              <button className="btn-primary full-width mt-4" onClick={nextStep}>
                Continue to Plans
              </button>
              
              <p className="auth-footer">
                Already have an account? <Link href="/login">Login</Link>
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="step-content fadeIn">
              <h2>Choose Plan</h2>
              <p className="muted">Select a subscription that fits your impact goals.</p>
              
              <div className="plan-selection">
                <div 
                  className={`plan-card glass ${formData.plan === "monthly" ? "selected" : ""}`}
                  onClick={() => setFormData({...formData, plan: "monthly"})}
                >
                  <Zap size={24} className="text-primary" />
                  <div className="plan-info">
                    <h4>Monthly</h4>
                    <span className="price">$19.99<small>/mo</small></span>
                  </div>
                </div>
                
                <div 
                  className={`plan-card glass ${formData.plan === "yearly" ? "selected" : ""}`}
                  onClick={() => setFormData({...formData, plan: "yearly"})}
                >
                  <ShieldCheck size={24} className="text-secondary" />
                  <div className="plan-info">
                    <h4>Yearly</h4>
                    <span className="price">$189.99<small>/yr</small></span>
                    <span className="savings">Save 20%</span>
                  </div>
                </div>
              </div>
              
              <div className="actions">
                <button className="btn-outline" onClick={prevStep}>Back</button>
                <button className="btn-primary" onClick={nextStep}>Select Charity</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step-content fadeIn">
              <h2>Select Charity</h2>
              <p className="muted">Choose where your contribution goes. You can change this later.</p>
              
              <div className="charity-list">
                {CHARITIES.map((c) => (
                  <div 
                    key={c.id} 
                    className={`charity-item glass ${formData.charityId === c.id ? "selected" : ""}`}
                    onClick={() => setFormData({...formData, charityId: c.id})}
                  >
                    <div className="check-icon">
                      {formData.charityId === c.id && <CheckCircle2 size={16} />}
                    </div>
                    <div>
                      <h5>{c.name}</h5>
                      <p>{c.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pct-slider mt-4">
                <label>Contribution Percentage: <strong>{formData.charityPct}%</strong></label>
                <input 
                  type="range" 
                  min="10" 
                  max="100" 
                  step="5"
                  value={formData.charityPct}
                  onChange={(e) => setFormData({...formData, charityPct: parseInt(e.target.value)})}
                />
                <small className="muted text-xs">Minimum 10% Required</small>
              </div>
              
              <div className="actions mt-auto">
                <button className="btn-outline" onClick={prevStep}>Back</button>
                <button className="btn-primary">Complete Signup</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
