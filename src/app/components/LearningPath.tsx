import { useState } from 'react';
import { UserProfile } from '../App.tsx';
import { ShieldAlert, Calendar, CheckCircle2, Circle, Play, ArrowRight } from 'lucide-react';

interface LearningPathProps {
  cvUploaded: boolean;
  userProfile: UserProfile;
  completedCoursesCount: number;
  onNavigate: (tab: string) => void;
}

export default function LearningPath({ cvUploaded, userProfile, completedCoursesCount, onNavigate }: LearningPathProps) {
  const [selectedPhase, setSelectedPhase] = useState<number>(1);

  // Dynamic phase calculations
  const phase1Status = 'completed';
  const phase2Status = completedCoursesCount === 3 ? 'completed' : 'active';
  const phase3Status = completedCoursesCount === 3 ? 'active' : 'pending';
  const phase4Status = 'pending';

  const phases = [
    {
      id: 1,
      title: "Skills Translation & Base Audit",
      time: "Month 1",
      status: phase1Status,
      icon: "📋",
      agentNote: "L1 Resume Analyzer translated raw career data. Your management skills overlap 85% of corporate benchmarks.",
      details: [
        "Translate specific experience codes to corporate descriptors",
        "Perform baseline audit of data proficiency",
        "Align LinkedIn profile metadata with target roles"
      ]
    },
    {
      id: 2,
      title: "Core Upskilling & Curriculum",
      time: `Months 2-${Math.max(2, userProfile.timelineMonths - 1)}`,
      status: phase2Status,
      icon: "📚",
      agentNote: "L4 Curriculum Coordinator mapped 3 courses to bridge SQL, Python, and Tableau gaps.",
      details: [
        "Complete SQL Bootcamp course & solve practice queries",
        "Learn Python basic syntaxes & dataframes (Pandas)",
        "Build 3 interactive dashboards on Tableau Public"
      ]
    },
    {
      id: 3,
      title: "Portfolio & Applied Capstones",
      time: `Month ${userProfile.timelineMonths}`,
      status: phase3Status,
      icon: "📂",
      agentNote: "L3 Skill Gap Planner recommends creating a GitHub portfolio showing SQL queries and parsed data.",
      details: [
        "Build a data parsing script on public dataset",
        "Publish an exploratory data analysis (EDA) project on GitHub",
        "Draft case study document explaining operations optimizations"
      ]
    },
    {
      id: 4,
      title: "Enterprise Matching & Placement",
      time: `Month ${userProfile.timelineMonths + 1}+`,
      status: phase4Status,
      icon: "💼",
      agentNote: "L5 Success Advisor matches finalized profiles with verified industry partner recruiters.",
      details: [
        "Undergo mock technical interviews (SQL & case studies)",
        "Submit translated profile to SkillBridge Partner directory",
        "Enter corporate internship / placement pipeline"
      ]
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="badge badge-success" style={{ fontSize: '10px' }}>Completed</span>;
      case 'active':
        return <span className="badge badge-accent" style={{ fontSize: '10px' }}>Active</span>;
      default:
        return <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-dim)', fontSize: '10px' }}>Upcoming</span>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 size={18} style={{ color: 'var(--success)' }} />;
      case 'active':
        return <Play size={16} style={{ color: 'var(--accent)' }} />;
      default:
        return <Circle size={16} style={{ color: 'var(--text-dim)' }} />;
    }
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <h2 className="view-title">Milestone Roadmap</h2>
        <p className="view-description">
          L5 Success Advisor designed a customized, time-phased curriculum pathway to fit your {userProfile.timelineMonths}-month transition schedule.
        </p>
      </div>

      {!cvUploaded ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '64px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <ShieldAlert className="neon-text-primary" size={48} />
          <h3 style={{ fontSize: '20px' }}>Resume Analysis Required</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '440px', fontSize: '14px', lineHeight: '1.6' }}>
            A personalized roadmap requires resume context and career goal parameters. Please parse your resume first.
          </p>
          <button className="btn btn-primary" onClick={() => onNavigate('cv-upload')}>
            Upload Resume
          </button>
        </div>
      ) : (
        <div className="dashboard-grid">
          {/* Left Panel: Timeline */}
          <div className="glass-card" style={{ gridColumn: 'span 7' }}>
            <h3 style={{ marginBottom: '24px', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={18} style={{ color: 'var(--accent)' }} />
              Transition Timeline
            </h3>

            <div className="roadmap-timeline">
              {phases.map((phase) => (
                <div 
                  key={phase.id} 
                  className={`roadmap-node ${phase.status === 'active' ? 'active' : ''} ${phase.status === 'completed' ? 'completed' : ''}`}
                  style={{ cursor: 'pointer', padding: '12px 16px', borderRadius: 'var(--radius-sm)', background: selectedPhase === phase.id ? 'rgba(255,255,255,0.02)' : 'transparent', border: selectedPhase === phase.id ? '1px solid var(--card-border)' : '1px solid transparent' }}
                  onClick={() => setSelectedPhase(phase.id)}
                >
                  <div className="roadmap-dot"></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginRight: '8px' }}>
                    {getStatusIcon(phase.status)}
                  </div>
                  <div className="roadmap-node-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '700', color: selectedPhase === phase.id ? 'var(--accent)' : '#fff' }}>
                        {phase.title}
                      </h4>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 'bold' }}>{phase.time}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '6px', alignItems: 'center' }}>
                      {getStatusBadge(phase.status)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel: Selected Phase Details */}
          <div className="glass-card" style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '16px', marginBottom: '16px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>PHASE {selectedPhase} AUDIT DETAILS</span>
                <h3 style={{ fontSize: '18px', marginTop: '6px', color: 'var(--accent)' }}>{phases[selectedPhase - 1].title}</h3>
              </div>

              {/* Agent Note */}
              <div style={{ background: 'rgba(139,92,246,0.04)', borderLeft: '3px solid var(--primary)', padding: '12px 16px', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0', marginBottom: '20px' }}>
                <span style={{ fontSize: '10px', color: 'var(--primary)', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>SUCCESS ADVISOR ADVICE</span>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  {phases[selectedPhase - 1].agentNote}
                </p>
              </div>

              {/* Detail Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h4 style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '0.05em' }}>REQUIRED ACTION STEPS</h4>
                {phases[selectedPhase - 1].details.map((detail, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--accent)', marginTop: '2px', fontSize: '12px' }}>✓</span>
                    <span style={{ fontSize: '13px', lineHeight: '1.4' }}>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action button */}
            <div style={{ marginTop: '24px' }}>
              {selectedPhase === 2 ? (
                <button className="btn btn-accent" style={{ width: '100%' }} onClick={() => onNavigate('courses')}>
                  Start Curriculum Studies
                  <ArrowRight size={16} />
                </button>
              ) : selectedPhase === 1 ? (
                <button className="btn btn-secondary" style={{ width: '100%', cursor: 'default' }}>
                  Audit Met (Resume Synced)
                </button>
              ) : (
                <button className="btn btn-secondary" style={{ width: '100%' }} onClick={() => onNavigate('checklist')}>
                  Review Full Action Checklist
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
