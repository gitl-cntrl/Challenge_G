import React, { useState } from 'react';
import { UploadCloud, CheckCircle, FileText, ArrowRight, RefreshCw } from 'lucide-react';

interface CVUploadProps {
  cvUploaded: boolean;
  cvFileName: string;
  onUploadStart: (fileName: string) => void;
  onNavigate: (tab: string) => void;
}

export default function CVUpload({ cvUploaded, cvFileName, onUploadStart, onNavigate }: CVUploadProps) {
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [uploading, setUploading] = useState<boolean>(false);

  const simulateUpload = (fileName: string) => {
    setUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          onUploadStart(fileName);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      simulateUpload(file.name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateUpload(e.target.files[0].name);
    }
  };

  const translations = [
    { military: "Logistics Platoon Leader (O-2)", civilian: "Operations & Logistics Supervisor", domain: "Operations" },
    { military: "NCOIC Operational Readiness", civilian: "Project Operations & Quality Coordinator", domain: "Management" },
    { military: "Automotive Warrant Officer", civilian: "Director of Fleet & Facilities Maintenance", domain: "Engineering" },
    { military: "JOPES Systems Specialist", civilian: "Systems Administrator & Operational Planner", domain: "IT / Tech" },
    { military: "Squad Leader (E-6) - Communications", civilian: "IT Support Team Lead & Network Administrator", domain: "Communications" }
  ];

  const extractedSkills = [
    "Inventory Operations",
    "Supply Chain Resource Allocation",
    "Process Optimization",
    "Cross-functional Team Leadership",
    "Agile Operations",
    "Basic SQL Queries",
    "Statistical Data Entry",
    "Risk Mitigation & Safety Compliance"
  ];

  return (
    <div className="view-container">
      <div className="view-header">
        <h2 className="view-title">Resume Analyzer Agent</h2>
        <p className="view-description">
          Upload your resume. Our parsing agent translates non-civilian keywords, maps military credentials, and structure skills for target corporate roles.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Left Side: Upload Widget */}
        <div className="glass-card" style={{ gridColumn: 'span 7' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>CV / Resume Parsing Hub</h3>
          
          {!cvUploaded && !uploading && (
            <div 
              className={`upload-zone ${dragActive ? 'dragover' : ''}`}
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => document.getElementById('file-upload-input')?.click()}
            >
              <input 
                id="file-upload-input" 
                type="file" 
                accept=".pdf,.docx,.txt" 
                style={{ display: 'none' }} 
                onChange={handleFileChange}
              />
              <div className="upload-icon">
                <UploadCloud size={32} />
              </div>
              <div>
                <p style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                  Drag & drop your resume here
                </p>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  Supports PDF, DOCX, TXT (Max 10MB)
                </p>
              </div>
              <button className="btn btn-secondary" style={{ marginTop: '8px' }}>
                Browse Files
              </button>
            </div>
          )}

          {uploading && (
            <div className="upload-zone" style={{ cursor: 'default' }}>
              <div className="upload-icon" style={{ animation: 'agentWave 1.5s infinite alternate' }}>
                <RefreshCw size={24} style={{ animation: 'spin 2s linear infinite' }} />
              </div>
              <div className="upload-progress-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Reading document bits...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${uploadProgress}%` }}></div>
                </div>
              </div>
            </div>
          )}

          {cvUploaded && !uploading && (
            <div className="upload-zone" style={{ borderColor: 'var(--success)', cursor: 'default' }}>
              <div className="upload-icon" style={{ color: 'var(--success)', background: 'var(--success-glow)' }}>
                <CheckCircle size={32} />
              </div>
              <div>
                <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--success)', marginBottom: '4px' }}>
                  Resume Analyzed Successfully!
                </p>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center' }}>
                  <FileText size={14} /> {cvFileName}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => document.getElementById('file-upload-input')?.click()}
                >
                  Upload Another File
                </button>
                <button 
                  className="btn btn-accent" 
                  onClick={() => onNavigate('goal-setting')}
                >
                  Align Career Goals
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Translation Explainer */}
        <div className="glass-card" style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ marginBottom: '12px', fontSize: '18px' }}>Why Resume Translation?</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '16px' }}>
              Military, public service, and academic jargon often gets filtered out by standard Applicant Tracking Systems (ATS). Our Resume Analyzer Agent translates terms to prevent filtering and match industry keywords perfectly.
            </p>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--card-border)' }}>
              <span className="badge badge-accent" style={{ marginBottom: '8px' }}>System Capability</span>
              <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>
                Collaborates directly with the Market Intelligence Agent to match corporate recruitment queries in real time.
              </p>
            </div>
          </div>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '20px' }}
            onClick={() => onNavigate('dashboard')}
          >
            Open Profile Dashboard
          </button>
        </div>

        {/* Bottom Panel: Skills Translation and Extraction Output (Visible after upload) */}
        {cvUploaded && (
          <>
            <div className="glass-card" style={{ gridColumn: 'span 7' }}>
              <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>Agent Keyword Translation Log</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="translation-table">
                  <thead>
                    <tr>
                      <th>Original Term</th>
                      <th>Translated Corporate Term</th>
                      <th>Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {translations.map((t, idx) => (
                      <tr key={idx}>
                        <td style={{ fontWeight: '500', color: 'var(--text-muted)' }}>{t.military}</td>
                        <td style={{ fontWeight: '600', color: 'var(--accent)' }}>{t.civilian}</td>
                        <td>
                          <span className="badge badge-primary">{t.domain}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="glass-card" style={{ gridColumn: 'span 5' }}>
              <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>Extracted Skills Registry</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                The following skills were successfully parsed from your documents and synchronized with your talent profile:
              </p>
              <div className="skills-pill-container">
                {extractedSkills.map((skill, idx) => (
                  <div key={idx} className="skill-pill">
                    <span style={{ color: 'var(--primary)' }}>✦</span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
