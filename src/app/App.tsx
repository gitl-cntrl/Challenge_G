import { useState, useEffect, useRef } from 'react';
import '../styles/app.css';
import '../styles/components.css';
import Dashboard from './components/Dashboard.tsx';
import CVUpload from './components/CVUpload.tsx';
import GoalSetting from './components/GoalSetting.tsx';
import SkillGap from './components/SkillGap.tsx';
import LearningPath from './components/LearningPath.tsx';
import Courses from './components/Courses.tsx';
import Checklist from './components/Checklist.tsx';
import SuccessAnalysis from './components/SuccessAnalysis.tsx';
import { 
  LayoutDashboard, 
  UploadCloud, 
  Target, 
  TrendingUp, 
  Map, 
  BookOpen, 
  CheckSquare, 
  BarChart3, 
  Bot, 
  Sparkles, 
  Terminal 
} from 'lucide-react';

export interface AgentLog {
  id: string;
  time: string;
  sender: 'system' | 'orchestrator' | 'analyzer' | 'market' | 'planner' | 'coordinator' | 'advisor';
  senderName: string;
  message: string;
}

export interface AgentState {
  name: string;
  role: string;
  status: 'idle' | 'active' | 'finished';
  icon: string;
}

export interface UserProfile {
  name: string;
  currentRole: string;
  targetRole: string;
  targetSalary: number;
  timelineMonths: number;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // App Global States
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'John Doe',
    currentRole: 'Military Logistics Supervisor',
    targetRole: 'Data Analyst',
    targetSalary: 85000,
    timelineMonths: 4
  });

  const [cvUploaded, setCvUploaded] = useState<boolean>(false);
  const [cvFileName, setCvFileName] = useState<string>('');
  
  // Custom courses with completion tracking
  const [completedCourseIds, setCompletedCourseIds] = useState<string[]>([]);
  
  // Agent logging console lists
  const [agentLogs, setAgentLogs] = useState<AgentLog[]>([
    {
      id: 'init-1',
      time: '23:46:00',
      sender: 'system',
      senderName: 'SYSTEM',
      message: 'Multi-Agent SkillBridge AI System loaded.'
    },
    {
      id: 'init-2',
      time: '23:46:02',
      sender: 'orchestrator',
      senderName: 'Orchestrator',
      message: 'Awaiting User Profile details or Resume upload to synchronize agents.'
    }
  ]);

  const [agents, setAgents] = useState<Record<string, AgentState>>({
    analyzer: { name: 'Resume Analyzer', role: 'Skills Translation & Parsing', status: 'idle', icon: '📝' },
    market: { name: 'Market Intelligence', role: 'Salary, Demand & Job Profiles', status: 'idle', icon: '📈' },
    planner: { name: 'Skill Gap Planner', role: 'Skill Comparative Matrices', status: 'idle', icon: '📊' },
    coordinator: { name: 'Curriculum Matcher', role: 'Learning Recommendation Engine', status: 'idle', icon: '🎓' },
    advisor: { name: 'Success Advisor', role: 'Predictive Transition Models', status: 'idle', icon: '✨' }
  });

  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [agentLogs]);

  // Log adding helper
  const addLog = (sender: AgentLog['sender'], senderName: string, message: string) => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setAgentLogs(prev => [
      ...prev,
      {
        id: Math.random().toString(36).substr(2, 9),
        time: timeStr,
        sender,
        senderName,
        message
      }
    ]);
  };

  // Agent status toggler helper
  const setAgentStatus = (agentKey: string, status: AgentState['status']) => {
    setAgents(prev => ({
      ...prev,
      [agentKey]: {
        ...prev[agentKey],
        status
      }
    }));
  };

  // Trigger Multi-Agent Workflow Simulation for CV Upload
  const handleCVUploadStart = (fileName: string) => {
    setCvUploaded(true);
    setCvFileName(fileName);
    addLog('orchestrator', 'Orchestrator', `Resume file detected: "${fileName}". Initiating analytical loop.`);
    
    // Step-by-step timeout simulation representing the agents calling and answering each other
    setTimeout(() => {
      setAgentStatus('analyzer', 'active');
      addLog('analyzer', 'Resume Analyzer', 'Reading resume segments. Parsing experience structure...');
    }, 1000);

    setTimeout(() => {
      addLog('analyzer', 'Resume Analyzer', 'Identified military credentials. Translating keywords: "Logistics Platoon Leader" -> "Supply Chain Operations Manager".');
    }, 2500);

    setTimeout(() => {
      addLog('analyzer', 'Resume Analyzer', 'Skills extracted: [Inventory Management, Team Leadership, Operational Logistics, Basic Excel, Critical Thinking]. Processing translation parameters.');
      setAgentStatus('analyzer', 'finished');
    }, 4000);

    setTimeout(() => {
      setAgentStatus('market', 'active');
      addLog('orchestrator', 'Orchestrator', 'Broadcasting translated skills profile to Market Intelligence Agent.');
    }, 5000);

    setTimeout(() => {
      addLog('market', 'Market Intelligence', `Fetching current employment statistics for target role: "${userProfile.targetRole}" in Technology sector.`);
    }, 6200);

    setTimeout(() => {
      addLog('market', 'Market Intelligence', `Data match: Job demand is HIGH (12% YoY growth). Median salary: $${userProfile.targetSalary.toLocaleString()}. Skills benchmark loaded.`);
      setAgentStatus('market', 'finished');
    }, 7800);

    setTimeout(() => {
      setAgentStatus('planner', 'active');
      addLog('orchestrator', 'Orchestrator', 'Activating Skill Gap Planner to overlap parsed skills vs market benchmarks.');
    }, 8500);

    setTimeout(() => {
      addLog('planner', 'Skill Gap Planner', 'Performing comparative matrices math. Current match index: 38%. Major gaps: SQL (Advanced), Python (Data Science), Tableau, Statistics.');
      setAgentStatus('planner', 'finished');
    }, 10500);

    setTimeout(() => {
      setAgentStatus('coordinator', 'active');
      addLog('orchestrator', 'Orchestrator', 'Invoking Curriculum Matcher to identify educational resources for gaps.');
    }, 11500);

    setTimeout(() => {
      addLog('coordinator', 'Curriculum Matcher', 'Mapping curriculum registry. Recommended: SQL Bootcamp, Data Science Basics (Python), and Business Intelligence with Tableau.');
      setAgentStatus('coordinator', 'finished');
    }, 13000);

    setTimeout(() => {
      setAgentStatus('advisor', 'active');
      addLog('orchestrator', 'Orchestrator', 'Invoking Success Advisor for final predictive scoring and timeline forecast.');
    }, 14000);

    setTimeout(() => {
      addLog('advisor', 'Success Advisor', `Transition readiness score calculated: 45%. Completion of curriculum roadmap will advance readiness to 88%. Timeline forecast: ${userProfile.timelineMonths} months.`);
      setAgentStatus('advisor', 'finished');
      addLog('system', 'SYSTEM', 'Multi-Agent simulation completed. Dashboard UI populated.');
    }, 16000);
  };

  // Trigger goal update simulation
  const handleGoalsUpdated = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
    addLog('orchestrator', 'Orchestrator', `Target Goal updated: "${updatedProfile.targetRole}". Re-assessing variables.`);
    
    setAgentStatus('market', 'active');
    setTimeout(() => {
      addLog('market', 'Market Intelligence', `Re-benchmarking role expectations for ${updatedProfile.targetRole}. Estimated median compensation: $${updatedProfile.targetSalary.toLocaleString()}.`);
      setAgentStatus('market', 'finished');
      
      setAgentStatus('planner', 'active');
      setTimeout(() => {
        addLog('planner', 'Skill Gap Planner', `Adjusted missing skill matrices for ${updatedProfile.targetRole}. Critical gaps and curriculum metrics modified.`);
        setAgentStatus('planner', 'finished');
        
        setAgentStatus('advisor', 'active');
        setTimeout(() => {
          addLog('advisor', 'Success Advisor', `Re-evaluating timeline: ${updatedProfile.timelineMonths} months setup. Recalibrating monthly milestones.`);
          setAgentStatus('advisor', 'finished');
        }, 1000);
      }, 1000);
    }, 1000);
  };

  const handleToggleCourse = (courseId: string) => {
    setCompletedCourseIds(prev => {
      const exists = prev.includes(courseId);
      let updated;
      if (exists) {
        updated = prev.filter(id => id !== courseId);
        addLog('orchestrator', 'Orchestrator', `Course "${courseId}" marked incomplete. Recalculating readiness indices.`);
      } else {
        updated = [...prev, courseId];
        addLog('orchestrator', 'Orchestrator', `Course "${courseId}" successfully completed. Broadcasting progress to agents.`);
        setTimeout(() => {
          setAgentStatus('advisor', 'active');
          setTimeout(() => {
            const newScore = Math.min(45 + updated.length * 15, 100);
            addLog('advisor', 'Success Advisor', `Variable update processed. Current skill completeness index increased. Transition readiness is now ${newScore}%.`);
            setAgentStatus('advisor', 'finished');
          }, 800);
        }, 300);
      }
      return updated;
    });
  };

  // Nav mapping
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'cv-upload', label: 'Resume Analyzer', icon: <UploadCloud size={18} /> },
    { id: 'goal-setting', label: 'Goal Alignment', icon: <Target size={18} /> },
    { id: 'skill-gap', label: 'Skill Gap Analysis', icon: <BarChart3 size={18} /> },
    { id: 'learning-path', label: 'Milestone Roadmap', icon: <Map size={18} /> },
    { id: 'courses', label: 'Target Courses', icon: <BookOpen size={18} /> },
    { id: 'checklist', label: 'Action Checklist', icon: <CheckSquare size={18} /> },
    { id: 'success-analysis', label: 'Success Insights', icon: <TrendingUp size={18} /> }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            userProfile={userProfile} 
            cvUploaded={cvUploaded} 
            completedCoursesCount={completedCourseIds.length} 
            totalCoursesCount={3}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      case 'cv-upload':
        return (
          <CVUpload 
            cvUploaded={cvUploaded} 
            cvFileName={cvFileName} 
            onUploadStart={handleCVUploadStart} 
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      case 'goal-setting':
        return (
          <GoalSetting 
            userProfile={userProfile} 
            onSave={handleGoalsUpdated} 
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      case 'skill-gap':
        return (
          <SkillGap 
            cvUploaded={cvUploaded} 
            userProfile={userProfile}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      case 'learning-path':
        return (
          <LearningPath 
            cvUploaded={cvUploaded} 
            userProfile={userProfile}
            completedCoursesCount={completedCourseIds.length}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      case 'courses':
        return (
          <Courses 
            cvUploaded={cvUploaded} 
            completedCourseIds={completedCourseIds} 
            onToggleCourse={handleToggleCourse} 
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      case 'checklist':
        return (
          <Checklist 
            cvUploaded={cvUploaded} 
            completedCoursesCount={completedCourseIds.length} 
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      case 'success-analysis':
        return (
          <SuccessAnalysis 
            cvUploaded={cvUploaded} 
            completedCoursesCount={completedCourseIds.length} 
            userProfile={userProfile}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      default:
        return <div>View not found</div>;
    }
  };

  return (
    <div className="app-container">
      {/* Glow effects */}
      <div className="glow-orb glow-orb-primary"></div>
      <div className="glow-orb glow-orb-accent"></div>

      {/* Left Sidebar Menu */}
      <aside className="sidebar">
        <div className="brand-header">
          <Bot className="neon-text-accent" size={24} />
          <h1 className="brand-logo">SkillBridge AI</h1>
        </div>

        <nav style={{ flex: 1 }}>
          <ul className="sidebar-menu">
            {menuItems.map(item => (
              <li key={item.id}>
                <div 
                  className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="user-avatar">
            {userProfile.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="user-info">
            <span className="user-name">{userProfile.name}</span>
            <span className="user-role">{cvUploaded ? 'Profile Parsed' : 'New Transitioner'}</span>
          </div>
        </div>
      </aside>

      {/* Main View Area */}
      <main className="main-content">
        {renderContent()}
      </main>

      {/* Right Multi-Agent Terminal Panel */}
      <aside className="agent-panel">
        <div className="agent-panel-header">
          <span className="agent-panel-title">
            <Sparkles size={16} />
            AGENTIC PANEL
          </span>
          <div className="agent-scanning-dot"></div>
        </div>

        {/* List of Agents and States */}
        <div className="agent-grid">
          {Object.entries(agents).map(([key, agent]) => (
            <div key={key} className={`agent-card ${agent.status === 'active' ? 'active' : ''}`}>
              <div className="agent-avatar-wrapper">
                <div className="agent-avatar">{agent.icon}</div>
                <span className={`agent-status-indicator ${agent.status}`}></span>
              </div>
              <div className="agent-card-info">
                <span className="agent-card-name">
                  {agent.name}
                  {agent.status === 'active' && (
                    <span style={{ fontSize: '9px', color: 'var(--accent)', fontWeight: 'bold' }}>RUNNING</span>
                  )}
                </span>
                <span className="agent-card-role">{agent.role}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Live Conversation Console */}
        <div className="agent-console">
          <div className="console-header">
            <span><Terminal size={10} style={{ marginRight: '4px' }} /> system logs</span>
            <span style={{ opacity: 0.5 }}>ACTIVE PORT</span>
          </div>
          <div className="console-logs">
            {agentLogs.map(log => (
              <div key={log.id} className="console-log-item">
                <span className="console-log-time">[{log.time}]</span>
                <span className={`console-log-sender ${log.sender}`}>{log.senderName}:</span>
                <span className="console-log-message">{log.message}</span>
              </div>
            ))}
            <div ref={consoleEndRef} />
          </div>
        </div>
      </aside>
    </div>
  );
}
