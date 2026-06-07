import { ShieldAlert, CheckCircle, Circle, ExternalLink, GraduationCap } from 'lucide-react';

interface CoursesProps {
  cvUploaded: boolean;
  completedCourseIds: string[];
  onToggleCourse: (courseId: string) => void;
  onNavigate: (tab: string) => void;
}

export default function Courses({ cvUploaded, completedCourseIds, onToggleCourse, onNavigate }: CoursesProps) {
  
  const recommendedCourses = [
    {
      id: "sql-101",
      title: "SQL Bootcamp: Database Queries for Beginners",
      platform: "Coursera / Udemy",
      duration: "18 Hours",
      skills: ["SQL Basics", "JOINS & Aggregations", "Database Normalization"],
      gapFilled: "SQL Queries",
      link: "https://www.coursera.org",
      description: "Learn database querying from scratch. Master filters, subqueries, group by, and complex joins required for analytics positions."
    },
    {
      id: "py-101",
      title: "Python for Data Analysis & Pandas",
      platform: "Harvard CS50 / edX",
      duration: "32 Hours",
      skills: ["Python Syntax", "Pandas Dataframes", "Data Cleaning"],
      gapFilled: "Python Basics",
      link: "https://www.edx.org",
      description: "Intermediate programming course covering variables, collections, data cleaning routines, and file structure analysis."
    },
    {
      id: "tab-101",
      title: "Business Intelligence & Tableau Analytics",
      platform: "LinkedIn Learning",
      duration: "14 Hours",
      skills: ["Tableau Public", "Interactive Charts", "Dashboard UX"],
      gapFilled: "Data Visual (Tableau)",
      link: "https://www.linkedin.com/learning",
      description: "Create interactive visual reports. Design corporate-ready dashboards, story boards, and publish mock visual worksheets."
    }
  ];

  return (
    <div className="view-container">
      <div className="view-header">
        <h2 className="view-title">Target Courses</h2>
        <p className="view-description">
          L4 Curriculum Matcher selected platform certifications mapping directly to your high-priority competency gaps.
        </p>
      </div>

      {!cvUploaded ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '64px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <ShieldAlert className="neon-text-primary" size={48} />
          <h3 style={{ fontSize: '20px' }}>Resume Analysis Required</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '440px', fontSize: '14px', lineHeight: '1.6' }}>
            We cannot map curriculum resources without auditing your skills. Please upload your CV/Resume to sync target courses.
          </p>
          <button className="btn btn-primary" onClick={() => onNavigate('cv-upload')}>
            Upload Resume
          </button>
        </div>
      ) : (
        <div className="dashboard-grid">
          {/* Main Courses Grid */}
          <div style={{ gridColumn: 'span 12', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {recommendedCourses.map((course) => {
              const isCompleted = completedCourseIds.includes(course.id);
              
              return (
                <div 
                  key={course.id} 
                  className="glass-card" 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    gap: '24px',
                    borderColor: isCompleted ? 'rgba(16, 185, 129, 0.3)' : 'var(--card-border)'
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <span className="badge badge-accent">{course.platform}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>⏱ {course.duration}</span>
                      <span className="badge badge-primary">GAP FILLED: {course.gapFilled}</span>
                    </div>

                    <h3 style={{ fontSize: '18px', marginBottom: '8px', color: isCompleted ? 'var(--success)' : '#fff' }}>
                      {course.title}
                    </h3>
                    
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '12px' }}>
                      {course.description}
                    </p>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {course.skills.map((skill, index) => (
                        <span 
                          key={index} 
                          style={{ 
                            fontSize: '11px', 
                            background: 'rgba(255,255,255,0.03)', 
                            border: '1px solid var(--card-border)', 
                            padding: '4px 8px', 
                            borderRadius: '4px',
                            color: 'var(--text-muted)'
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Right */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-end', minWidth: '180px' }}>
                    <a 
                      href={course.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn btn-secondary" 
                      style={{ fontSize: '12px', padding: '10px 16px', width: '100%', display: 'flex', justifyContent: 'center' }}
                    >
                      <GraduationCap size={16} />
                      Course Portal
                      <ExternalLink size={12} />
                    </a>

                    <button 
                      className={`btn ${isCompleted ? 'btn-secondary' : 'btn-accent'}`} 
                      style={{ 
                        fontSize: '12px', 
                        padding: '10px 16px', 
                        width: '100%', 
                        display: 'flex', 
                        justifyContent: 'center',
                        borderColor: isCompleted ? 'var(--success)' : 'transparent',
                        color: isCompleted ? 'var(--success)' : ''
                      }}
                      onClick={() => onToggleCourse(course.id)}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle size={16} style={{ marginRight: '6px' }} />
                          Completed!
                        </>
                      ) : (
                        <>
                          <Circle size={16} style={{ marginRight: '6px' }} />
                          Mark Completed
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
