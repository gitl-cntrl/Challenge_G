import { useState, useEffect } from 'react';
import { ShieldAlert, Square, CheckCircle2 } from 'lucide-react';

interface ChecklistProps {
  cvUploaded: boolean;
  completedCoursesCount: number;
  onNavigate: (tab: string) => void;
}

interface ChecklistItem {
  id: string;
  category: 'admin' | 'skills' | 'career';
  text: string;
  checked: boolean;
  canToggle: boolean;
}

export default function Checklist({ cvUploaded, completedCoursesCount, onNavigate }: ChecklistProps) {
  // Set up items
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: "chk-1", category: "admin", text: "Parse resume & verify military keyword translations", checked: true, canToggle: false },
    { id: "chk-2", category: "admin", text: "Align target sector & salary expectations in SkillBridge Settings", checked: true, canToggle: false },
    { id: "chk-3", category: "skills", text: "Complete SQL Database queries course", checked: false, canToggle: false },
    { id: "chk-4", category: "skills", text: "Complete Python basic syntax course", checked: false, canToggle: false },
    { id: "chk-5", category: "skills", text: "Complete Tableau Business Intelligence dashboards course", checked: false, canToggle: false },
    { id: "chk-6", category: "career", text: "Build public project repository detailing SQL case study", checked: false, canToggle: true },
    { id: "chk-7", category: "career", text: "Conduct mock technical interview loops", checked: false, canToggle: true },
    { id: "chk-8", category: "career", text: "Submit translated credentials portfolio to corporate partners", checked: false, canToggle: true }
  ]);

  // Synchronize courses completed count with checklist item checked status
  useEffect(() => {
    setItems(prev => prev.map(item => {
      if (item.id === "chk-3") return { ...item, checked: completedCoursesCount >= 1 };
      if (item.id === "chk-4") return { ...item, checked: completedCoursesCount >= 2 };
      if (item.id === "chk-5") return { ...item, checked: completedCoursesCount >= 3 };
      return item;
    }));
  }, [completedCoursesCount]);

  const handleToggle = (id: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id && item.canToggle) {
        return { ...item, checked: !item.checked };
      }
      return item;
    }));
  };

  const checkedCount = items.filter(item => item.checked).length;
  const progressPercent = Math.round((checkedCount / items.length) * 100);

  const getCategoryTitle = (cat: string) => {
    switch (cat) {
      case 'admin': return 'Administrative Audit & Goals';
      case 'skills': return 'Academic & Technical Upskilling';
      default: return 'Career Matching & Mock Assessments';
    }
  };

  const categories: ChecklistItem['category'][] = ['admin', 'skills', 'career'];

  return (
    <div className="view-container">
      <div className="view-header">
        <h2 className="view-title">Action Checklist</h2>
        <p className="view-description">
          Collaborative action plan populated by system agents. Mark tasks complete as you progress.
        </p>
      </div>

      {!cvUploaded ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '64px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <ShieldAlert className="neon-text-primary" size={48} />
          <h3 style={{ fontSize: '20px' }}>Resume Analysis Required</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '440px', fontSize: '14px', lineHeight: '1.6' }}>
            A synchronized action checklist requires resume metadata. Please upload your CV/Resume to compile tasks.
          </p>
          <button className="btn btn-primary" onClick={() => onNavigate('cv-upload')}>
            Upload Resume
          </button>
        </div>
      ) : (
        <div className="dashboard-grid">
          {/* Left Panel: Checklist */}
          <div className="glass-card" style={{ gridColumn: 'span 8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--card-border)', paddingBottom: '16px' }}>
              <h3 style={{ fontSize: '18px' }}>Active Tasks</h3>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--accent)' }}>{checkedCount} / {items.length} completed</span>
                <div style={{ width: '120px', height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', marginTop: '6px' }}>
                  <div style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--accent)', borderRadius: '2px', boxShadow: '0 0 6px var(--accent)' }}></div>
                </div>
              </div>
            </div>

            {categories.map((cat, catIdx) => (
              <div key={catIdx} style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', borderLeft: '3px solid var(--primary)', paddingLeft: '8px' }}>
                  {getCategoryTitle(cat)}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {items.filter(item => item.category === cat).map((item) => (
                    <div 
                      key={item.id} 
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '12px', 
                        padding: '12px 16px', 
                        background: 'rgba(255,255,255,0.01)', 
                        border: '1px solid var(--card-border)', 
                        borderRadius: 'var(--radius-sm)',
                        cursor: item.canToggle ? 'pointer' : 'default',
                        opacity: item.checked && !item.canToggle ? 0.7 : 1
                      }}
                      onClick={() => handleToggle(item.id)}
                    >
                      {item.checked ? (
                        <CheckCircle2 size={18} style={{ color: 'var(--success)', flexShrink: 0 }} />
                      ) : item.canToggle ? (
                        <Square size={18} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
                      ) : (
                        <Square size={18} style={{ color: 'var(--text-muted)', flexShrink: 0, opacity: 0.5 }} />
                      )}
                      
                      <span 
                        style={{ 
                          fontSize: '13px', 
                          textDecoration: item.checked ? 'line-through' : 'none',
                          color: item.checked ? 'var(--text-muted)' : '#fff'
                        }}
                      >
                        {item.text}
                      </span>

                      {!item.canToggle && !item.checked && (
                        <span 
                          className="badge badge-primary" 
                          style={{ marginLeft: 'auto', fontSize: '8px', cursor: 'pointer' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate('courses');
                          }}
                        >
                          Course Lock
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Panel: Checklist Advisor */}
          <div className="glass-card" style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Task Progression</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
                Your task lists are generated dynamically based on skills mappings. Checking items off tells agents to recalculate success scores and match criteria.
              </p>
              
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--card-border)', marginBottom: '16px' }}>
                <span style={{ fontSize: '10px', color: 'var(--accent)', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>ORCHESTRATION TIP</span>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  If you have external certificates or projects that meet these steps, mark them off manually where allowed.
                </p>
              </div>
            </div>

            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => onNavigate('dashboard')}>
              Return to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
