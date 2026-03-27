"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import DrawManager from "@/components/DrawManager";
import { Users, Trophy, Heart, ShieldCheck, Mail, Edit3, Trash2 } from "lucide-react";
import "./admin.css";

const MOCK_USERS = [
  { id: "1", name: "John Doe", email: "john@example.com", status: "Active", sub: "Annual", impact: "$420" },
  { id: "2", name: "Sarah Smith", email: "sarah@example.com", status: "Active", sub: "Monthly", impact: "$125" },
  { id: "3", name: "Mike Johnson", email: "mike@example.com", status: "Inactive", sub: "None", impact: "$0" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("draws");

  return (
    <main className="admin-page">
      <Navbar />
      
      <div className="container admin-grid">
        <header className="admin-header">
          <div className="flex-row items-center gap-1 mb-2">
            <ShieldCheck size={20} className="text-secondary" />
            <h4 className="text-secondary uppercase font-bold text-sm tracking-widest">Admin Control</h4>
          </div>
          <h1 className="text-4xl font-extrabold text-white">Platform Oversight</h1>
          <p className="text-muted text-lg mt-2">Manage users, draws, and charitable impact.</p>
        </header>

        {/* Global Admin Stats */}
        <section className="admin-stats-row">
          <div className="admin-stat-card glass">
            <Users className="text-primary" />
            <div className="stat-info">
              <span className="label">Total Users</span>
              <span className="value">15,420</span>
            </div>
          </div>
          <div className="admin-stat-card glass">
            <Trophy className="text-secondary" />
            <div className="stat-info">
              <span className="label">Prize Pool</span>
              <span className="value">$145k</span>
            </div>
          </div>
          <div className="admin-stat-card glass">
            <Heart className="text-accent" />
            <div className="stat-info">
              <span className="label">Total Impact</span>
              <span className="value">$85,240</span>
            </div>
          </div>
        </section>

        <div className="admin-content-layout">
          <aside className="admin-tabs">
            <button 
              className={`tab-btn ${activeTab === "draws" ? "active" : ""}`}
              onClick={() => setActiveTab("draws")}
            >
              <Trophy size={18} />
              <span>Draw Management</span>
            </button>
            <button 
              className={`tab-btn ${activeTab === "users" ? "active" : ""}`}
              onClick={() => setActiveTab("users")}
            >
              <Users size={18} />
              <span>User Base</span>
            </button>
            <button 
              className={`tab-btn ${activeTab === "charities" ? "active" : ""}`}
              onClick={() => setActiveTab("charities")}
            >
              <Heart size={18} />
              <span>Charity Partners</span>
            </button>
            <button 
              className={`tab-btn ${activeTab === "winners" ? "active" : ""}`}
              onClick={() => setActiveTab("winners")}
            >
              <ShieldCheck size={18} />
              <span>Winner Verifications</span>
            </button>
          </aside>

          <div className="admin-tab-content">
            {activeTab === "draws" && <DrawManager />}
            
            {activeTab === "users" && (
              <div className="admin-card glass fadeIn">
                <div className="card-header pb-6 border-b border-white/5 flex-row justify-between items-center">
                  <h3>User Management</h3>
                  <button className="btn-primary-sm">Export CSV</button>
                </div>
                <div className="admin-table-container">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Status</th>
                        <th>Plan</th>
                        <th>Charity Impact</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_USERS.map((user) => (
                        <tr key={user.id}>
                          <td>
                            <div className="user-cell">
                              <div className="user-avatar">{user.name[0]}</div>
                              <div>
                                <div className="user-name">{user.name}</div>
                                <div className="user-email">{user.email}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className={`status-pill ${user.status.toLowerCase()}`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="text-muted">{user.sub}</td>
                          <td className="font-bold text-primary">{user.impact}</td>
                          <td>
                            <div className="table-actions">
                              <button className="icon-btn" title="Edit"><Edit3 size={16} /></button>
                              <button className="icon-btn" title="Email"><Mail size={16} /></button>
                              <button className="icon-btn text-danger" title="Delete"><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "charities" && (
              <div className="admin-card glass fadeIn p-12 text-center text-muted">
                <Heart size={48} className="mx-auto mb-4 opacity-20" />
                <h3>Charity Management</h3>
                <p className="mt-2">Partner onboarding and impact tracking dashboard.</p>
                <button className="btn-primary mt-6">Add New Partner</button>
              </div>
            )}

            {activeTab === "winners" && (
              <div className="admin-card glass fadeIn p-12 text-center text-muted">
                <ShieldCheck size={48} className="mx-auto mb-4 opacity-20" />
                <h3>Winner Verification flow</h3>
                <p className="mt-2">Approve winner proofs and track payouts.</p>
                <button className="btn-secondary mt-6">View Pending Proofs</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
