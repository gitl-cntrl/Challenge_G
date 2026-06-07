import { UserProfile } from '../App.tsx';
import { BarChart2, ShieldAlert, Award, TrendingUp, Sparkles } from 'lucide-react';

interface SkillGapProps {
  cvUploaded: boolean;
  userProfile: UserProfile;
  onNavigate: (tab: string) => void;
}

export default function SkillGap({ cvUploaded, userProfile, onNavigate }: SkillGapProps) {
  
  // Custom skills profile data
  const skillProfile: Record<string, Array<{ name: string; current: number; target: number; priority: 'High' | 'Medium' | 'Low' }>> = {
    'Data Analyst': [
      { name: 'SQL Queries', current: 20, target: 85, priority: 'High' },
      { name: 'Python Basics', current: 10, target: 75, priority: 'High' },
      { name: 'Data Visual (Tableau)', current: 15, target: 80, priority: 'High' },
      { name: 'Statistics & Math', current: 25, target: 65, priority: 'Medium' },
      { name: 'Operations & Process', current: 85, target: 50, priority: 'Low' },
      { name: 'Team Leadership', current: 90, target: 60, priority: 'Low' }
    ],
    'Software Engineer': [
      { name: 'Algorithms & Structures', current: 15, target: 90, priority: 'High' },
      { name: 'JavaScript / TypeScript', current: 25, target: 85, priority: 'High' },
      { name: 'System Design', current: 10, target: 70, priority: 'High' },
      { name: 'Database Management', current: 30, target: 75, priority: 'Medium' },
      { name: 'Agile & DevOps', current: 80, target: 60, priority: 'Low' },
      { name: 'Team Leadership', current: 90, target: 50, priority: 'Low' }
    ],
    'Operations Manager': [
      { name: 'Resource Allocation', current: 90, target: 80, priority: 'Low' },
      { name: 'Process Optimization', current: 85, target: 85, priority: 'Medium' },
      { name: 'Budget Management', current: 40, target: 75, priority: 'High' },
      { name: 'Supply Chain Logistics', current: 95, target: 70, priority: 'Low' },
      { name: 'Agile Operations', current: 30, target: 65, priority: 'High' },
      { name: 'Risk Assessment', current: 80, target: 75, priority: 'Medium' }
    ],
    'Product Manager': [
      { name: 'Product Roadmap Design', current: 20, target: 85, priority: 'High' },
      { name: 'Market Research', current: 30, target: 75, priority: 'High' },
      { name: 'Agile / Scrum Leads', current: 85, target: 80, priority: 'Low' },
      { name: 'UX/UI Wireframing', current: 15, target: 65, priority: 'Medium' },
      { name: 'Data Visualization', current: 25, target: 70, priority: 'High' },
      { name: 'Cross-Team Leadership', current: 90, target: 85, priority: 'Low' }
    ]
  };

  const getSkills = () => {
    return skillProfile[userProfile.targetRole] || skillProfile['Data Analyst'];
  };

  const currentSkills = getSkills();

  return (
    <div className="view-container">
      <div className="view-header">
        <h2 className="view-title">Skill Gap Analysis</h2>
        <p className="view-description">
          L3 Skill Gap Planner compares your current translated skill set with corporate requirements to identify pathways for targeted upslowing.
        </p>
      </div>

      {!cvUploaded ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '64px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <ShieldAlert className="neon-text-primary" size={48} />
          <h3 style={{ fontSize: '20px' }}>Resume Analysis Required</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '440px', fontSize: '14px', lineHeight: '1.6' }}>
            We cannot compile skill-gap metrics without reading your current experience level. Please upload your CV/Resume to activate the skill matcher.
          </p>
          <button className="btn btn-primary" onClick={() => onNavigate('cv-upload')}>
            Upload Resume
          </button>
        </div>
      ) : (
        <div className="dashboard-grid">
          {/* Left Panel: Chart */}
          <div className="glass-card" style={{ gridColumn: 'span 8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BarChart2 size={18} style={{ color: 'var(--accent)' }} />
                Current vs. Target Competency Index
              </h3>
              <div style={{ display: 'flex', gap: '16px', fontSize: '11px', fontWeight: 'bold' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '12px', height: '12px', background: 'var(--primary)', borderRadius: '3px' }}></span>
                  CURRENT SKILL
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '12px', height: '12px', background: 'var(--accent)', borderRadius: '3px' }}></span>
                  TARGET REQUIRED
                </span>
              </div>
            </div>

            {/* Custom Responsive SVG Chart */}
            <div className="skills-comparison-chart">
              {currentSkills.map((s, idx) => (
                <div key={idx} className="chart-bar-column">
                  <div className="chart-bar-group">
                    {/* Current Bar */}
                    <div 
                      className="chart-bar current" 
                      style={{ height: `${s.current * 1.8}px` }}
                      title={`Current Level: ${s.current}%`}
                    ></div>
                    {/* Target Bar */}
                    <div 
                      className="chart-bar target" 
                      style={{ height: `${s.target * 1.8}px` }}
                      title={`Target Level: ${s.target}%`}
                    ></div>
                  </div>
                  <span className="chart-bar-label" title={s.name}>{s.name}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                * Competency rating values calculated as relative percentages parsed by L1 & L3 agents.
              </p>
              <button className="btn btn-secondary" style={{ fontSize: '12px', padding: '8px 16px' }} onClick={() => onNavigate('courses')}>
                Bridge Gaps &rarr;
              </button>
            </div>
          </div>

          {/* Right Panel: Highlights & Priority breakdown */}
          <div className="glass-card" style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} style={{ color: 'var(--primary)' }} />
              Planner Insights
            </h3>

            {/* Strengths Card */}
            <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '16px', borderRadius: 'var(--radius-md)', display: 'flex', gap: '12px' }}>
              <Award style={{ color: 'var(--success)', flexShrink: 0 }} size={20} />
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--success)', marginBottom: '4px' }}>EXCESS STRENGTHS</h4>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                  You exceed benchmarks in **Leadership** & **Operations Planning** due to your supervisor experience. Highlight this on your CV!
                </p>
              </div>
            </div>

            {/* High Priority Gaps */}
            <div>
              <h4 style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
                High Priority Gaps
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {currentSkills.filter(s => s.priority === 'High' && s.current < s.target).map((s, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '8px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)' }}>
                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{s.name}</span>
                    <span className="badge badge-accent" style={{ fontSize: '9px' }}>-{s.target - s.current}% gap</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Medium Priority Gaps */}
            <div>
              <h4 style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
                Medium Priority Gaps
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {currentSkills.filter(s => s.priority === 'Medium').map((s, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '8px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)' }}>
                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{s.name}</span>
                    <span className="badge badge-primary" style={{ fontSize: '9px' }}>-{s.target - s.current}% gap</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 'auto', borderTop: '1px solid var(--card-border)', paddingTop: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <TrendingUp size={16} className="neon-text-primary" />
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                L3 agent suggests finishing SQL Bootcamp first.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
