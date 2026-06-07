import React, { useState } from 'react';
import { UserProfile } from '../App.tsx';
import { Target, Calendar, ShieldCheck, HelpCircle } from 'lucide-react';

interface GoalSettingProps {
  userProfile: UserProfile;
  onSave: (updatedProfile: UserProfile) => void;
  onNavigate: (tab: string) => void;
}

export default function GoalSetting({ userProfile, onSave, onNavigate }: GoalSettingProps) {
  const [name, setName] = useState<string>(userProfile.name);
  const [currentRole, setCurrentRole] = useState<string>(userProfile.currentRole);
  const [targetRole, setTargetRole] = useState<string>(userProfile.targetRole);
  const [targetSalary, setTargetSalary] = useState<number>(userProfile.targetSalary);
  const [timelineMonths, setTimelineMonths] = useState<number>(userProfile.timelineMonths);
  const [industry, setIndustry] = useState<string>('Tech');
  const [saved, setSaved] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      currentRole,
      targetRole,
      targetSalary,
      timelineMonths
    });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onNavigate('dashboard');
    }, 1500);
  };

  // Static market insight dictionary driven mock representation
  const marketInsights: Record<string, { demand: string; growth: string; velocity: string; matchIndex: string }> = {
    'Data Analyst': { demand: 'High', growth: '12%', velocity: 'Fast (3-4 weeks)', matchIndex: '42%' },
    'Software Engineer': { demand: 'Very High', growth: '18%', velocity: 'Fast (2-4 weeks)', matchIndex: '28%' },
    'Operations Manager': { demand: 'Moderate', growth: '6%', velocity: 'Average (4-6 weeks)', matchIndex: '75%' },
    'Product Manager': { demand: 'High', growth: '10%', velocity: 'Average (5-7 weeks)', matchIndex: '35%' },
  };

  const getInsights = () => {
    return marketInsights[targetRole] || { demand: 'Moderate', growth: '8%', velocity: 'Average (4-6 weeks)', matchIndex: '30%' };
  };

  const currentInsights = getInsights();

  return (
    <div className="view-container">
      <div className="view-header">
        <h2 className="view-title">Goal Alignment</h2>
        <p className="view-description">
          Define your target career objectives. The Market Intelligence Agent scans employment indexes to validate goals and align missing competency benchmarks.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Left Card: Input Form */}
        <form className="glass-card" style={{ gridColumn: 'span 7' }} onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '20px', fontSize: '18px' }}>Career Target Parameters</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Full Name */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>TRANSITIONER NAME</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', color: '#fff', fontSize: '14px' }}
                required
              />
            </div>

            {/* Current Role */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>CURRENT METRIC OR MILITARY RATING</label>
              <input 
                type="text" 
                value={currentRole} 
                onChange={(e) => setCurrentRole(e.target.value)}
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', color: '#fff', fontSize: '14px' }}
                required
              />
            </div>

            {/* Target Role selection */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>DESIRED CIVILIAN TARGET CAREER</label>
              <select 
                value={targetRole} 
                onChange={(e) => setTargetRole(e.target.value)}
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', color: '#fff', fontSize: '14px' }}
              >
                <option value="Data Analyst">Data Analyst</option>
                <option value="Software Engineer">Software Engineer</option>
                <option value="Operations Manager">Operations Manager</option>
                <option value="Product Manager">Product Manager</option>
              </select>
            </div>

            {/* Target Salary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>EXPECTED SALARY (USD / YR)</label>
                <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--accent)' }}>${targetSalary.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="50000" 
                max="160000" 
                step="5000"
                value={targetSalary} 
                onChange={(e) => setTargetSalary(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent)' }}
              />
            </div>

            {/* Target timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>TARGET TIMELINE (MONTHS)</label>
                <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary)' }}>{timelineMonths} Months</span>
              </div>
              <input 
                type="range" 
                min="2" 
                max="12" 
                value={timelineMonths} 
                onChange={(e) => setTimelineMonths(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--primary)' }}
              />
            </div>

            {/* Industry Verticals */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>TARGET SECTOR</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {['Tech', 'Finance', 'Logistics', 'Consulting'].map(ind => (
                  <button 
                    key={ind}
                    type="button"
                    className={`btn ${industry === ind ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, fontSize: '12px', padding: '8px 0' }}
                    onClick={() => setIndustry(ind)}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
              <button type="submit" className="btn btn-accent" style={{ flex: 1 }}>
                Synchronize Target Goals
              </button>
              {saved && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success)', fontSize: '13px', fontWeight: '600' }}>
                  <ShieldCheck size={18} /> Goals Synced!
                </div>
              )}
            </div>
          </div>
        </form>

        {/* Right Card: Market Intelligence Agent Output */}
        <div className="glass-card" style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div className="metric-icon-box accent" style={{ width: '36px', height: '36px' }}>
                <Target size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: '15px' }}>Market Intelligence Report</h4>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>AGENT ID: L2-MARKET</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Insight 1: Demand level */}
              <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '12px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>SECTOR JOB DEMAND</span>
                <span className="badge badge-accent" style={{ fontSize: '12px', padding: '4px 12px' }}>{currentInsights.demand}</span>
              </div>

              {/* Insight 2: Growth index */}
              <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '12px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>YEAR-OVER-YEAR HIRING GROWTH</span>
                <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>+{currentInsights.growth} Growth</span>
              </div>

              {/* Insight 3: Hiring velocity */}
              <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '12px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>AVERAGE INTERVIEW VELOCITY</span>
                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} style={{ color: 'var(--accent)' }} />
                  {currentInsights.velocity}
                </span>
              </div>

              {/* Insight 4: Initial overlap score */}
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>ESTIMATED STARTING SKILL MATCH</span>
                <span style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary)' }}>{currentInsights.matchIndex} overlap</span>
              </div>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--card-border)', marginTop: '20px', display: 'flex', gap: '10px' }}>
            <HelpCircle size={20} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
              Market indicators are updated hourly based on corporate job post trends. Alignment changes will automatically restart critical matching operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
