"use client";

import Navbar from "@/components/Navbar";
import { Heart, Trophy, Shield, Users, Target, Globe } from "lucide-react";
import "./about.css";

export default function AboutPage() {
  return (
    <main className="about-page">
      <Navbar />
      
      <section className="about-hero py-20">
        <div className="container text-center">
          <h1 className="text-6xl font-black text-white mb-6">Our Mission</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Digital Heroes is a platform dedicated to turning personal performance into collective impact. 
            We believe that every game, every score, and every hero can contribute to a better world.
          </p>
        </div>
      </section>

      <section className="container py-20">
        <div className="grid-about">
            <div className="about-content">
                <h2 className="section-title text-left">The Vision</h2>
                <p className="text-muted text-lg mb-8">
                    Our platform was born from the idea that sports can be a vehicle for change. 
                    By combining the thrill of competition with the power of philanthropy, 
                    we've created a unique ecosystem where everyone wins.
                </p>
                <div className="vision-stats">
                    <div className="vision-stat glass p-12 text-center">
                        <Heart className="text-primary mb-2 mx-auto" size={32} />
                        <span className="value">100%</span>
                        <p className="label">Transparency</p>
                    </div>
                    <div className="vision-stat glass p-12 text-center">
                        <Users className="text-secondary mb-2 mx-auto" size={32} />
                        <span className="value">15k+</span>
                        <p className="label">Community</p>
                    </div>
                </div>
            </div>

            <div className="about-sidebar">
                <div className="sidebar-card glass p-12">
                    <h3 className="text-xl font-extrabold text-white mb-6">Core Values</h3>
                    <div className="values-list">
                        <div className="value-item">
                            <Shield size={20} className="text-primary" />
                            <div>
                                <h5>Trust</h5>
                                <p>We maintain full transparency with all charity contributions.</p>
                            </div>
                        </div>
                        <div className="value-item">
                            <Target size={20} className="text-secondary" />
                            <div>
                                <h5>Impact</h5>
                                <p>We prioritize results and measurable progress for our partners.</p>
                            </div>
                        </div>
                        <div className="value-item">
                            <Globe size={20} className="text-accent" />
                            <div>
                                <h5>Global</h5>
                                <p>We support causes spanning across all continents and communities.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </main>
  );
}
