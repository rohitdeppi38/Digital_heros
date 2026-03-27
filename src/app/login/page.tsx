"use client";

import Link from "next/link";
import { Heart, Lock, Mail, ArrowRight } from "lucide-react";
import "./login.css";

export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-card glass fadeIn">
        <div className="login-header">
          <Link href="/" className="logo-center">
            <Heart size={32} className="text-primary mb-2" fill="currentColor" />
            <h1>Digital Heroes</h1>
          </Link>
          <p className="text-muted text-center mt-2">Welcome back to the movement.</p>
        </div>

        <form className="login-form">
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="icon" />
              <input type="email" placeholder="hero@example.com" required />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="icon" />
              <input type="password" placeholder="••••••••" required />
            </div>
          </div>

          <div className="flex-row justify-between items-center mb-6">
            <label className="checkbox-container">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Remember me
            </label>
            <Link href="/forgot" className="forgot-link text-xs font-semibold text-primary">Forgot Password?</Link>
          </div>

          <Link href="/dashboard" className="btn-primary full-width">
            Sign In <ArrowRight size={18} />
          </Link>
        </form>

        <div className="login-footer text-center mt-8">
          <p className="text-muted text-sm">
            Don't have an account? <Link href="/signup" className="text-primary font-bold">Join the Mission</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
