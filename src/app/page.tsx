import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CharityShowcase from "@/components/CharityShowcase";
import "./page.css";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      <CharityShowcase />

      {/* Features Section */}
      <section className="features py-20">
        <div className="container">
          <h2 className="section-title text-center">The Digital Hero Loop</h2>
          <div className="features-grid">
            <div className="feature-card glass">
              <div className="feature-icon primary">01</div>
              <h3>Subscribe</h3>
              <p>Choose your plan and start your journey as a hero.</p>
            </div>
            <div className="feature-card glass">
              <div className="feature-icon secondary">02</div>
              <h3>Enter Scores</h3>
              <p>Submit your latest golf performance and stay active.</p>
            </div>
            <div className="feature-card glass">
              <div className="feature-icon accent">03</div>
              <h3>Win & Impact</h3>
              <p>Win prizes every month and support charities you love.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
