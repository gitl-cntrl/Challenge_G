import { UserProfile } from '../App.tsx';
import { ShieldAlert, DollarSign, Briefcase, ThumbsUp, MessageSquare } from 'lucide-react';

interface SuccessAnalysisProps {
  cvUploaded: boolean;
  completedCoursesCount: number;
  userProfile: UserProfile;
  onNavigate: (tab: string) => void;
}

export default function SuccessAnalysis({ cvUploaded, completedCoursesCount, userProfile, onNavigate }: SuccessAnalysisProps) {
  
  // Calculate readiness score
  const baseScore = 15;
  const cvScore = cvUploaded ? 30 : 0;
  const courseScore = completedCoursesCount * 15;
  const readinessScore = Math.min(baseScore + cvScore + courseScore, 100);

  // Derive status assessments
  const getLikelihood = () => {
    if (readinessScore < 50) return { label: "MODERATE", color: "var(--warning)" };
    if (readinessScore < 80) return { label: "HIGH", color: "var(--accent)" };
    return { label: "VERY HIGH", color: "var(--success)" };
  };

  const getSalaryPotential = () => {
    const min = Math.round(userProfile.targetSalary * 0.9);
    const max = Math.round(userProfile.targetSalary * 1.1);
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
  };

  const currentLikelihood = getLikelihood();
  const salaryPotential = getSalaryPotential();

  const agentFeedback = [
    {
      agent: "Resume Analyzer",
      avatar: "📝",
      role: "Skill Translation",
      color: "var(--primary)",
      message: "Translated operational leadership records into 'Logistics and Team Supervisor' competencies. Keywords are optimized to bypass corporate ATS filters with high efficiency."
    },
    {
      agent: "Market Intelligence",
      avatar: "📈",
      role: "Salary & Hiring Trends",
      color: "var(--accent)",
      message: "Data Analyst roles are growing in tech and finance sectors. Your salary request of $" + userProfile.targetSalary.toLocaleString() + " fits the middle 50% bracket for starting corporate profiles."
    },
    {
      agent: "Skill Gap Planner",
      avatar: "📊",
      role: "Gap Assessments",
      color: "var(--warning)",
      message: "Your primary bottleneck is SQL syntax and schema querying. We've prioritized SQL Bootcamp completion to maximize immediate interview performance."
    },
    {
      agent: "Curriculum Matcher",
      avatar: "🎓",
      role: "Learning Optimization",
      color: "hsl(210, 100%, 70%)",
      message: "Recommending course completion order: SQL first, then Pandas Python libraries, then Tableau visuals. Studies can be concurrent but sequential focus yields better retention."
    },
    {
      agent: "Success Advisor",
      avatar: "✨",
      role: "Predictive Analytics",
      color: "var(--success)",
      message: "With a target timeline of " + userProfile.timelineMonths + " months, you have 120 days to cover studies. Dedicating 8 hours weekly ensures comfortable coverage of all portfolio milestones."
    }
  ];

  return (
    <div className="view-container">
      <div className="view-header">
        <h2 className="view-title">Success Insights</h2>
        <p className="view-description">
          L5 Success Advisor synthesizes metrics from all active agents to project readiness indexes and corporate hiring alignments.
        </p>
      </div>

      {!cvUploaded ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '64px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <ShieldAlert className="neon-text-primary" size={48} />
          <h3 style={{ fontSize: '20px' }}>Resume Analysis Required</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '440px', fontSize: '14px', lineHeight: '1.6' }}>
            Success projections require active skills benchmarks. Please upload your CV/Resume to compile success analytics.
          </p>
          <button className="btn btn-primary" onClick={() => onNavigate('cv-upload')}>
            Upload Resume
          </button>
        </div>
      ) : (
        <div className="dashboard-grid">
          {/* Left Panel: Gauges */}
          <div className="glass-card" style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '18px' }}>Predictive Assessment</h3>

            {/* Metric 1: Score */}
            <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '16px' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>MATCH READINESS SCORE</span>
              <span className="neon-text-accent" style={{ fontSize: '36px', fontWeight: '800' }}>{readinessScore}%</span>
            </div>

            {/* Metric 2: Likelihood */}
            <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '16px' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>PLACEMENT LIKELIHOOD</span>
              <span style={{ fontSize: '20px', fontWeight: '800', color: currentLikelihood.color }}>
                {currentLikelihood.label}
              </span>
            </div>

            {/* Metric 3: Salary potential */}
            <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '16px' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>COMPENSATION POTENTIAL RANGE</span>
              <span style={{ fontSize: '18px', fontWeight: '700', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <DollarSign size={16} style={{ color: 'var(--success)' }} />
                {salaryPotential}
              </span>
            </div>

            {/* Metric 4: Placement Timeline */}
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>EXPECTED TIME-TO-HIRE</span>
              <span style={{ fontSize: '18px', fontWeight: '700', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Briefcase size={16} style={{ color: 'var(--primary)' }} />
                {userProfile.timelineMonths} - {userProfile.timelineMonths + 1} Months
              </span>
            </div>

            <div style={{ background: 'rgba(16, 185, 129, 0.04)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '12px', borderRadius: 'var(--radius-sm)', display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <ThumbsUp size={18} style={{ color: 'var(--success)', flexShrink: 0 }} />
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                Completing SQL Bootcamp & publishing 1 GitHub project increases placement likelihood to **VERY HIGH**.
              </p>
            </div>
          </div>

          {/* Right Panel: Advisor chat logs */}
          <div className="glass-card" style={{ gridColumn: 'span 8', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={18} style={{ color: 'var(--accent)' }} />
              Collaborating Agent debriefings
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', maxHeight: '420px', paddingRight: '8px' }}>
              {agentFeedback.map((feedback, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '14px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--card-border)', padding: '14px 16px', borderRadius: 'var(--radius-md)' }}>
                  <div 
                    style={{ 
                      width: '36px', 
                      height: '36px', 
                      borderRadius: 'var(--radius-sm)', 
                      background: 'rgba(255,255,255,0.02)', 
                      border: '1px solid ' + feedback.color, 
                      color: feedback.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      flexShrink: 0
                    }}
                  >
                    {feedback.avatar}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <h4 style={{ fontSize: '13px', fontWeight: '700' }}>{feedback.agent}</h4>
                      <span style={{ fontSize: '10px', color: feedback.color, fontWeight: '700', textTransform: 'uppercase' }}>
                        {feedback.role}
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      {feedback.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
