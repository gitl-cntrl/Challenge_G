import { UserProfile } from '../App.tsx';
import { 
  FileText, 
  Target, 
  BookOpen, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  ChevronRight, 
  ShieldAlert 
} from 'lucide-react';

interface DashboardProps {
  userProfile: UserProfile;
  cvUploaded: boolean;
  completedCoursesCount: number;
  totalCoursesCount: number;
  onNavigate: (tab: string) => void;
}

export default function Dashboard({ 
  userProfile, 
  cvUploaded, 
  completedCoursesCount, 
  totalCoursesCount, 
  onNavigate 
}: DashboardProps) {
  // Dynamically calculate score based on status
  // Base score 15. If cvUploaded + 30. Each course + 15. Max 100.
  const baseScore = 15;
  const cvScore = cvUploaded ? 30 : 0;
  const courseScore = completedCoursesCount * 15;
  const readinessScore = Math.min(baseScore + cvScore + courseScore, 100);

  // SVG dash offset calculation for circular meter
  const circleRadius = 50;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (readinessScore / 100) * circumference;

  return (
    <div className="view-container">
      {/* Greetings Header */}
      <div className="view-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="view-title" style={{ fontSize: '30px' }}>Welcome Back, {userProfile.name}</h2>
          <p className="view-description">
            Your Multi-Agent career pathway is active. Currently monitoring transitions to <strong className="neon-text-accent">{userProfile.targetRole}</strong>.
          </p>
        </div>
        <span className="badge badge-accent" style={{ padding: '8px 16px', fontSize: '12px' }}>
          AGENT MATRIX: SYNCHRONIZED
        </span>
      </div>

      {/* Metric Widgets Row */}
      <div className="dashboard-grid" style={{ marginBottom: '24px' }}>
        <div className="metric-row">
          {/* Target Role widget */}
          <div className="metric-widget">
            <div className="metric-icon-box accent">
              <Target size={20} />
            </div>
            <div className="metric-data">
              <span className="metric-value">{userProfile.targetRole}</span>
              <span className="metric-label">Target Civilian Role</span>
            </div>
          </div>

          {/* Resume parsed status widget */}
          <div className="metric-widget">
            <div className="metric-icon-box primary">
              <FileText size={20} />
            </div>
            <div className="metric-data">
              <span className="metric-value" style={{ color: cvUploaded ? 'var(--success)' : 'var(--danger)' }}>
                {cvUploaded ? 'Synchronized' : 'Missing Resume'}
              </span>
              <span className="metric-label">Skills Translation</span>
            </div>
          </div>

          {/* Target Courses widget */}
          <div className="metric-widget">
            <div className="metric-icon-box success">
              <BookOpen size={20} />
            </div>
            <div className="metric-data">
              <span className="metric-value">{completedCoursesCount} / {totalCoursesCount}</span>
              <span className="metric-label">Required Courses Done</span>
            </div>
          </div>

          {/* Transition Timeline Widget */}
          <div className="metric-widget">
            <div className="metric-icon-box accent" style={{ background: 'rgba(234, 179, 8, 0.1)', color: 'var(--warning)' }}>
              <Clock size={20} />
            </div>
            <div className="metric-data">
              <span className="metric-value">{userProfile.timelineMonths} Months</span>
              <span className="metric-label">Target Timeline</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Left Card: Circular Readiness Score Meter */}
        <div className="glass-card" style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '16px', width: '100%', textAlign: 'left' }}>Transition Readiness</h3>
          
          <div className="circular-progress-wrapper">
            <svg width="140" height="140" style={{ transform: 'rotate(-90deg)' }}>
              <defs>
                <linearGradient id="readinessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--accent)" />
                </linearGradient>
              </defs>
              <circle className="circular-progress-bg" cx="70" cy="70" r={circleRadius} />
              <circle 
                className="circular-progress-bar" 
                cx="70" 
                cy="70" 
                r={circleRadius} 
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <div className="circular-progress-value">
              <span className="progress-percentage">{readinessScore}%</span>
              <span className="progress-label">MATCH INDEX</span>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '20px', lineHeight: '1.5' }}>
            {readinessScore < 50 ? (
              "Upload a resume and complete goals to allow agents to raise your transition readiness metrics."
            ) : readinessScore < 80 ? (
              "Good progress! Complete your remaining courses and checklists to lock in target alignment."
            ) : (
              "Ready to Apply! Agents indicate your profiles matches over 85% of corporate market needs."
            )}
          </p>
          
          <button 
            className="btn btn-secondary" 
            style={{ width: '100%', marginTop: '20px', fontSize: '13px', padding: '10px' }}
            onClick={() => onNavigate('success-analysis')}
          >
            Open Success Analysis
          </button>
        </div>

        {/* Right Card: Agent Status & Action Logs */}
        <div className="glass-card" style={{ gridColumn: 'span 8' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '18px' }}>Active Agent Recommendations</h3>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>UPDATED SECONDS AGO</span>
          </div>

          {!cvUploaded ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 0', border: '1px dashed var(--card-border)', borderRadius: 'var(--radius-md)', background: 'rgba(255, 255, 255, 0.01)' }}>
              <ShieldAlert className="neon-text-primary" size={36} style={{ marginBottom: '12px' }} />
              <h4 style={{ marginBottom: '6px' }}>Resume Parser Idle</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', maxWidth: '340px', marginBottom: '16px' }}>
                Agents require a parsed CV to create comparative skill-gaps and milestone lists.
              </p>
              <button 
                className="btn btn-primary" 
                onClick={() => onNavigate('cv-upload')}
              >
                Upload Resume Now
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Rec 1 from Skill Gap */}
              <div style={{ display: 'flex', gap: '16px', background: 'rgba(255, 255, 255, 0.02)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)' }}>
                <div style={{ color: 'var(--warning)', marginTop: '2px' }}><AlertCircle size={18} /></div>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>Skill Gap Planner Alert</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                    Major skills missing for <strong style={{ color: '#fff' }}>{userProfile.targetRole}</strong>: SQL (Advanced) and Python. Average salary matches are limited by these credentials.
                  </p>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    <span className="badge badge-accent">Priority Critical</span>
                    <div 
                      style={{ fontSize: '12px', color: 'var(--accent)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontWeight: 'bold' }}
                      onClick={() => onNavigate('skill-gap')}
                    >
                      Compare Skills <ChevronRight size={14} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Rec 2 from Curriculum Coordinator */}
              <div style={{ display: 'flex', gap: '16px', background: 'rgba(255, 255, 255, 0.02)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)' }}>
                <div style={{ color: 'var(--primary)', marginTop: '2px' }}><BookOpen size={18} /></div>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>Curriculum Matcher Recommendations</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                    Identified 3 courses to bridge SQL and Python gaps. Completing these increases your Readiness Index by 45%.
                  </p>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    <span className="badge badge-primary">3 Course Slots Available</span>
                    <div 
                      style={{ fontSize: '12px', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontWeight: 'bold' }}
                      onClick={() => onNavigate('courses')}
                    >
                      Browse Courses <ChevronRight size={14} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Rec 3 from Success Advisor */}
              <div style={{ display: 'flex', gap: '16px', background: 'rgba(255, 255, 255, 0.02)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)' }}>
                <div style={{ color: 'var(--success)', marginTop: '2px' }}><CheckCircle size={18} /></div>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>Success Advisor Timeline Sync</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                    Your {userProfile.timelineMonths}-month milestones are loaded. Step 1 (Resume Translation) is complete. Prepare for Step 2 (Core Upskilling).
                  </p>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    <span className="badge badge-success">Milestone 1 Met</span>
                    <div 
                      style={{ fontSize: '12px', color: 'var(--success)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontWeight: 'bold' }}
                      onClick={() => onNavigate('learning-path')}
                    >
                      Open Roadmap Timeline <ChevronRight size={14} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Panel: App Info cards */}
      <div className="dashboard-grid" style={{ marginTop: '24px' }}>
        <div className="glass-card" style={{ gridColumn: 'span 6', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <TrendingUp className="neon-text-accent" size={24} />
          <div>
            <h4 style={{ fontSize: '15px', marginBottom: '4px' }}>Want to tweak career aspirations?</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px' }}>
              Modify target salaries, change target roles, or adjust timelines.
            </p>
            <div 
              style={{ fontSize: '12px', color: 'var(--accent)', cursor: 'pointer', fontWeight: '600' }}
              onClick={() => onNavigate('goal-setting')}
            >
              Adjust Goal Settings &rarr;
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ gridColumn: 'span 6', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CheckCircle className="neon-text-primary" size={24} />
          <div>
            <h4 style={{ fontSize: '15px', marginBottom: '4px' }}>Personalized Action Tasks</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px' }}>
              View agent-prioritized checklist steps for successful transition.
            </p>
            <div 
              style={{ fontSize: '12px', color: 'var(--primary)', cursor: 'pointer', fontWeight: '600' }}
              onClick={() => onNavigate('checklist')}
            >
              Open Checklist tasks &rarr;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
