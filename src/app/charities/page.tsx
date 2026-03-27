"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Search, Filter, MapPin, Heart, ArrowRight } from "lucide-react";
import "./charities.css";

const MOCK_CHARITIES = [
  { 
    id: "1", 
    name: "Ocean Clean Alliance", 
    category: "Environment", 
    impact: "2.5M lbs removed", 
    location: "Global",
    image: "https://images.unsplash.com/photo-1484291470158-b8f8d608850d?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: "2", 
    name: "Educate Every Child", 
    category: "Education", 
    impact: "12k Students", 
    location: "Sub-Saharan Africa",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: "3", 
    name: "Forest Rebirth", 
    category: "Environment", 
    impact: "850k Trees Planted", 
    location: "Amazon Basin",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: "4", 
    name: "Pure Water Initiative", 
    category: "Health", 
    impact: "500 Wells Built", 
    location: "Worldwide",
    image: "https://images.unsplash.com/photo-1541810271594-7182ec846430?auto=format&fit=crop&q=80&w=800"
  },
];

export default function CharitiesPage() {
  const [search, setSearch] = useState("");

  const filteredCharities = MOCK_CHARITIES.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="charities-page">
      <Navbar />
      
      <section className="charities-hero">
        <div className="container">
          <h1 className="text-5xl font-extrabold text-white mb-4">Our Hero Partners</h1>
          <p className="text-muted text-xl max-w-2xl mx-auto">
            We partner with world-class charities making real, measurable impact. 
            Choose the cause that resonates with your mission.
          </p>
        </div>
      </section>

      <div className="container sticky-filter glass">
        <div className="filter-content">
          <div className="search-bar">
            <Search size={20} className="muted" />
            <input 
              type="text" 
              placeholder="Search by name or category..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-actions">
            <button className="filter-btn">
              <Filter size={18} />
              <span>Filter</span>
            </button>
          </div>
        </div>
      </div>

      <section className="charity-grid-section container">
        <div className="charity-grid">
          {filteredCharities.map((charity) => (
            <div key={charity.id} className="charity-card glass-hover fadeIn">
              <div className="charity-image" style={{ backgroundImage: `url(${charity.image})` }}>
                <span className="category-tag">{charity.category}</span>
              </div>
              <div className="charity-card-content">
                <div className="flex-row justify-between items-start mb-2">
                  <h3>{charity.name}</h3>
                  <Heart size={18} className="text-muted hover:text-primary cursor-pointer" />
                </div>
                <div className="charity-stat-row">
                  <div className="stat-pill">
                    <MapPin size={14} />
                    <span>{charity.location}</span>
                  </div>
                  <div className="stat-pill impact">
                    <span className="font-bold">{charity.impact}</span>
                  </div>
                </div>
                <p className="charity-desc">
                  Supporting global initiatives to create a sustainable and equitable future for all.
                </p>
                <button className="btn-link">
                  View Profile <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
