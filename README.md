# SkillBridge AI — Multi-Agent Career Transition Platform

SkillBridge AI is a high-fidelity prototype of an AI-powered skills development, resume translation, and learning recommendation system. It simulates a collaborative, multi-agent AI system that translates non-civilian/military credentials and guides users through targeted career transitions.

## 🤖 The Multi-Agent Orchestration

The platform's logic and advice are driven by a simulated network of 5 cooperating AI agents:
1. **Resume Analyzer Agent**: Parses uploaded CVs, translates military codes or public service jargon, and extracts baseline skill registries.
2. **Market Intelligence Agent**: Tracks target role trends, median compensation benchmarks, hiring growth, and average interview velocity.
3. **Skill Gap Planner Agent**: Calculates overlapping skills vs market requirements, prioritizing critical gaps and mapping strengths.
4. **Curriculum Coordinator Agent**: Identifies specific course programs and learning paths to bridge high-priority skill gaps.
5. **Success Advisor Agent**: Projects transition readiness index metrics, placement likelihoods, and personal milestones tips.

---

## 🛠️ Technology Stack

- **Core Framework**: React 18, TypeScript, Vite
- **Styling**: Premium custom CSS (Glassmorphic cards, HSL palettes, neon indicators, dynamic animations)
- **Icons**: Lucide React

---

## 🚀 How to Run the Application

To run the application locally, you must launch the Vite development server to compile and preview the code.

### Step 1: Install Dependencies
Open your terminal in the root directory (`C:\Users\borin\Documents\skillbridge-ai-source`) and run:
```bash
npm install
```

### Step 2: Run Development Server
Depending on your shell, use the corresponding command:

- **If using PowerShell** (where standard script execution is restricted):
  ```powershell
  cmd /c npm run dev
  ```
- **If using Command Prompt (cmd) or Git Bash**:
  ```bash
  npm run dev
  ```

### Step 3: View in Browser
Open your browser and navigate to the local server port printed in the terminal (by default: **`http://localhost:3000`**).

---

## 📂 Project Structure

```
skillbridge-ai-source/
├── package.json          # Dependency mappings
├── tsconfig.json         # TypeScript configurations
├── vite.config.ts        # Vite hot reload setups
├── index.html            # Entrypoint html shell
└── src/
    ├── main.tsx          # Root mounter
    ├── app/
    │   ├── App.tsx       # Sidebar, layout viewports & agent log terminal
    │   └── components/
    │       ├── Dashboard.tsx        # Readiness circular meter widgets
    │       ├── CVUpload.tsx         # Drag-and-drop resume parser translations
    │       ├── GoalSetting.tsx      # Target settings & L2 market benchmarks
    │       ├── SkillGap.tsx         # SVG comparative competency charts
    │       ├── LearningPath.tsx     # Milestone time-phased timelines
    │       ├── Courses.tsx          # Recommended curriculum catalog cards
    │       ├── Checklist.tsx        # Action task lists synced with states
    │       └── SuccessAnalysis.tsx  # Forecast gauges & agent debrief logs
    └── styles/
        ├── theme.css     # Dark mode tokens & glows keyframes
        ├── globals.css   # Reset base styles & glass UI components
        ├── app.css       # Layout grids, console terminals, sidebar menu
        └── components.css# Uploader, timeline node, and SVG bar charts
```
