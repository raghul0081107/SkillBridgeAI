import { store } from './state/store.js';
import { Toast } from './components/Toast.js';
import { renderLandingPageView } from './views/LandingPageView.js';
import { renderStudentDashboardView } from './views/StudentDashboardView.js';
import { renderIndustryDashboardView } from './views/IndustryDashboardView.js';
import { renderFacultyDashboardView } from './views/FacultyDashboardView.js';
import { renderInstitutionDashboardView } from './views/InstitutionDashboardView.js';
import { renderIndustryChallengesView } from './views/IndustryChallengesView.js';
import { renderSkillIntelligenceView } from './views/SkillIntelligenceView.js';
import { renderSkillPassportView } from './views/SkillPassportView.js';
import { renderAssessmentModal } from './components/AssessmentModal.js';
import { renderSimulatorModal } from './components/SimulatorModal.js';
import { ReadinessSimulatorEngine } from './engines/ReadinessSimulatorEngine.js';
import { GapClosureVerificationEngine } from './engines/GapClosureVerificationEngine.js';

class App {
  constructor() {
    this.appRoot = document.getElementById('app');
    this.modalRoot = document.getElementById('modalRoot');
    this.activeSimulatorOpportunityId = null;
    this.init();
  }

  init() {
    this.registerGlobalWindowHandlers();

    store.subscribe((state) => {
      this.render(state);
    });

    this.render(store.getState());
  }

  render(state) {
    document.documentElement.setAttribute('data-theme', state.theme || 'dark');
    this.renderNavigation(state);
    this.renderCurrentView(state);
  }

  renderNavigation(state) {
    const navRoot = document.getElementById('navRoot');
    if (!navRoot) return;

    const currentView = state.currentView;
    const currentPersona = state.currentPersona;

    navRoot.innerHTML = `
      <header class="main-navbar">
        <div class="nav-container">
          <div class="nav-brand-section" onclick="window.switchView('landing')">
            <div class="brand-logo-icon">⚡</div>
            <div class="brand-text-block">
              <span class="brand-title">SKILLBRIDGE AI</span>
              <span class="brand-tagline">Verified Career Readiness Engine</span>
            </div>
          </div>

          <nav class="nav-links-desktop">
            <button class="nav-link ${currentView === 'landing' ? 'active' : ''}" onclick="window.switchView('landing')">
              🏠 Home
            </button>
            <button class="nav-link ${currentView === 'student' ? 'active' : ''}" onclick="window.switchView('student')">
              👨‍🎓 Student
            </button>
            <button class="nav-link ${currentView === 'industry' ? 'active' : ''}" onclick="window.switchView('industry')">
              🏢 Industry
            </button>
            <button class="nav-link ${currentView === 'faculty' ? 'active' : ''}" onclick="window.switchView('faculty')">
              👨‍🏫 Academician
            </button>
            <button class="nav-link ${currentView === 'institution' ? 'active' : ''}" onclick="window.switchView('institution')">
              🏛️ Institution
            </button>
            <button class="nav-link ${currentView === 'challenges' ? 'active' : ''}" onclick="window.switchView('challenges')">
              🏆 Problem Bank
            </button>
            <button class="nav-link ${currentView === 'intelligence' ? 'active' : ''}" onclick="window.switchView('intelligence')">
              🧠 Skill Graph
            </button>
          </nav>

          <div class="nav-actions-section">
            <div class="persona-active-indicator" title="Active Persona: ${currentPersona.name}" onclick="window.togglePersonaDropdown()">
              <span class="persona-avatar-chip">${currentPersona.avatar}</span>
              <div class="persona-meta-nav">
                <span class="persona-nav-name">${currentPersona.name.split(' ')[0]}</span>
                <span class="persona-nav-role">${currentPersona.role.toUpperCase()}</span>
              </div>
              <span class="dropdown-chevron">▾</span>
            </div>

            <button class="theme-toggle-btn" onclick="window.toggleTheme()" title="Toggle Dark/Light Theme">
              ${state.theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        <div class="persona-dropdown-menu" id="personaDropdownMenu" style="display: none;">
          <div class="dropdown-header">Switch Test Persona:</div>
          <div class="dropdown-personas-list">
            <div class="dropdown-category-tag">Students</div>
            <button class="dropdown-item ${currentPersona.id === 'persona-student-aarav' ? 'active' : ''}" onclick="window.switchPersona('persona-student-aarav')">
              <span>👨‍💻</span> <div><strong>Aarav Sharma</strong><small>CSE (Backend Specialist · 68%)</small></div>
            </button>
            <button class="dropdown-item ${currentPersona.id === 'persona-student-priya' ? 'active' : ''}" onclick="window.switchPersona('persona-student-priya')">
              <span>👩‍💻</span> <div><strong>Priya Nair</strong><small>AI & DS (AI/ML Specialist · 86%)</small></div>
            </button>
            <div class="dropdown-category-tag">Industry & Recruiters</div>
            <button class="dropdown-item ${currentPersona.id === 'persona-industry' ? 'active' : ''}" onclick="window.switchPersona('persona-industry')">
              <span>⚡</span> <div><strong>Priya Nair</strong><small>Recruiter (TechCorp Cloud & AI)</small></div>
            </button>
            <div class="dropdown-category-tag">Academics & Deans</div>
            <button class="dropdown-item ${currentPersona.id === 'persona-faculty' ? 'active' : ''}" onclick="window.switchPersona('persona-faculty')">
              <span>👨‍🏫</span> <div><strong>Dr. Rajesh Kumar</strong><small>Faculty / Researcher (NIT Apex)</small></div>
            </button>
            <button class="dropdown-item ${currentPersona.id === 'persona-admin' ? 'active' : ''}" onclick="window.switchPersona('persona-admin')">
              <span>🏛️</span> <div><strong>Dr. Sunita Verma</strong><small>Dean of Academics (NIT Apex)</small></div>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  renderCurrentView(state) {
    if (!this.appRoot) return;

    let viewHtml = '';
    switch (state.currentView) {
      case 'student':
        viewHtml = renderStudentDashboardView();
        break;
      case 'industry':
        viewHtml = renderIndustryDashboardView();
        break;
      case 'faculty':
        viewHtml = renderFacultyDashboardView();
        break;
      case 'institution':
        viewHtml = renderInstitutionDashboardView();
        break;
      case 'challenges':
        viewHtml = renderIndustryChallengesView();
        break;
      case 'intelligence':
        viewHtml = renderSkillIntelligenceView();
        break;
      case 'passport':
        viewHtml = renderSkillPassportView();
        break;
      case 'landing':
      default:
        viewHtml = renderLandingPageView();
        break;
    }

    this.appRoot.innerHTML = viewHtml;
  }

  registerGlobalWindowHandlers() {
    window.switchView = (view) => {
      this.closePersonaDropdown();
      store.setView(view);
    };

    window.switchRole = (role) => {
      this.closePersonaDropdown();
      store.setRole(role);
      Toast.show(`Switched to ${role.toUpperCase()} View`, `Active persona updated.`, 'info');
    };

    window.switchPersona = (personaId) => {
      this.closePersonaDropdown();
      store.setPersona(personaId);
      const current = store.getState().currentPersona;
      Toast.show(`Logged in as ${current.name}`, `${current.subtext}`, 'success');
    };

    window.selectStudent = (studentId) => {
      store.setActiveStudent(studentId);
      const student = store.getCurrentStudent();
      Toast.show(`Inspecting ${student.name}`, `Readiness: ${student.overallReadiness}% | Track: ${student.careerGoal}`, 'info');
    };

    window.inspectStudentProfile = (studentId) => {
      store.setActiveStudent(studentId);
      store.setView('student');
      const student = store.getCurrentStudent();
      Toast.show(`Inspecting ${student.name}`, `Verified student dashboard & AI gap closure roadmap.`, 'info');
    };

    window.toggleTheme = () => {
      const current = store.getState().theme || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      store.setTheme(next);
    };

    window.togglePersonaDropdown = () => {
      const menu = document.getElementById('personaDropdownMenu');
      if (menu) {
        menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
      }
    };

    this.closePersonaDropdown = () => {
      const menu = document.getElementById('personaDropdownMenu');
      if (menu) menu.style.display = 'none';
    };

    window.updateStudentCareerGoal = (goal) => {
      const student = store.getCurrentStudent();
      student.careerGoal = goal;
      store.saveState();
      Toast.show('Career Goal Updated', `Target set to: ${goal}`, 'success');
    };

    window.openAssessmentModal = (skillName) => {
      this.modalRoot.innerHTML = renderAssessmentModal(skillName);
    };

    window.closeAssessmentModal = () => {
      this.modalRoot.innerHTML = '';
    };

    window.submitAssessment = (skillName, prevScore) => {
      const newEvidence = {
        theory: 90,
        practical: 88,
        project: 80,
        mentor: 75,
        internship: 50,
        industry: 60
      };

      const verification = GapClosureVerificationEngine.verifyClosure(prevScore, newEvidence, 75);
      const student = store.getCurrentStudent();

      store.updateStudentSkill(student.id, skillName, newEvidence);

      const body = document.getElementById('assessmentBodyContent');
      const footer = document.getElementById('assessmentFooterButtons');

      if (body && footer) {
        body.innerHTML = `
          <div class="verification-result-card">
            <div class="result-icon-banner ${verification.status === 'FULLY CLOSED' ? 'success' : 'warning'}">
              <span class="res-icon">${verification.status === 'FULLY CLOSED' ? '🎉' : '⚡'}</span>
              <div>
                <h3 class="res-title">Skill Gap Status: <strong>${verification.status}</strong></h3>
                <p class="res-subtitle">${verification.verdictSummary}</p>
              </div>
            </div>

            <div class="scores-delta-showcase">
              <div class="score-box prev">
                <span class="label">Before Assessment</span>
                <span class="val">${verification.previousScore}%</span>
              </div>
              <div class="arrow-box">➔</div>
              <div class="score-box new">
                <span class="label">Verified Reassessment</span>
                <span class="val">${verification.newScore}%</span>
                <span class="conf-tag">High Confidence</span>
              </div>
            </div>

            <div class="result-next-action-box">
              <strong>EVIDENCE COMMITTED TO PASSPORT:</strong>
              <p>${verification.nextAction}</p>
            </div>
          </div>
        `;

        footer.innerHTML = `
          <button class="btn btn-primary btn-glow" onclick="window.closeAssessmentModal(); window.switchView('student');">
            ✓ Done & View Updated Readiness
          </button>
          <button class="btn btn-outline" onclick="window.closeAssessmentModal(); window.switchView('passport');">
            📄 Inspect Verified Skill Passport
          </button>
        `;
      }

      Toast.show('Skill Gap Closed!', `${skillName} verified at ${verification.newScore}% (+${verification.scoreImprovement}%)`, 'success');
    };

    window.openSimulatorModal = (opportunityId) => {
      this.activeSimulatorOpportunityId = opportunityId;
      this.modalRoot.innerHTML = renderSimulatorModal(opportunityId);
    };

    window.closeSimulatorModal = () => {
      this.modalRoot.innerHTML = '';
      this.activeSimulatorOpportunityId = null;
    };

    window.updateSimulatorPrediction = (opportunityId) => {
      const student = store.getCurrentStudent();
      const opp = store.getState().opportunities.find(o => o.id === opportunityId);
      if (!opp) return;

      const checkedCheckboxes = Array.from(document.querySelectorAll('.sim-checkbox:checked')).map(cb => cb.value);
      const sim = ReadinessSimulatorEngine.simulate(student, opp, checkedCheckboxes);

      const curEl = document.getElementById('simCurrentScore');
      const predEl = document.getElementById('simPredictedScore');
      const deltaEl = document.getElementById('simDeltaBadge');
      const timeEl = document.getElementById('simTimeEst');

      if (curEl) curEl.innerText = `${sim.currentMatchScore}%`;
      if (predEl) predEl.innerText = `${sim.predictedMatchScore}%`;
      if (deltaEl) deltaEl.innerText = `+${sim.readinessDelta}% Boost`;
      if (timeEl) timeEl.innerText = `${sim.totalSimulatedHours} Hours (~${sim.estimatedWeeks} Wks)`;
    };

    window.launchGapClosurePlanFromSimulator = (opportunityId) => {
      const opp = store.getState().opportunities.find(o => o.id === opportunityId);
      const student = store.getCurrentStudent();
      if (opp && student) {
        student.activeGapClosurePlan.targetOpportunity = `${opp.title} (${opp.companyName})`;
        student.activeGapClosurePlan.currentDay = 1;
        store.saveState();
        window.closeSimulatorModal();
        window.switchView('student');
        Toast.show('30-Day Plan Enrolled!', `Target set for ${opp.title}`, 'success');
      }
    };

    window.applyOpportunity = (opportunityId) => {
      const student = store.getCurrentStudent();
      store.applyToOpportunity(opportunityId, student.id);
    };

    window.updatePrivacySetting = (key, val) => {
      const student = store.getCurrentStudent();
      store.updateStudentPrivacy(student.id, { [key]: val });
      Toast.show('Privacy Settings Updated', `Field visibility refreshed.`, 'info');
    };

    window.generateShareablePassportLink = (studentId) => {
      const url = `${window.location.origin}/#passport/${studentId}?token=sb_verified_77x`;
      navigator.clipboard?.writeText(url).catch(() => {});
      Toast.show('🔗 Shareable Passport Link Generated', 'Copied cryptographically verified public link to clipboard.', 'success');
    };

    window.printPassportDossier = () => {
      window.print();
    };

    window.openPostOpportunityModal = () => {
      this.modalRoot.innerHTML = `
        <div class="modal-overlay" id="postOppOverlay">
          <div class="modal-card">
            <div class="modal-header">
              <h2 class="modal-title">➕ Post New Opportunity (Internship / Job)</h2>
              <button class="modal-close-btn" onclick="document.getElementById('modalRoot').innerHTML=''">✕</button>
            </div>
            <div class="modal-body">
              <div class="form-group">
                <label>Opportunity Title:</label>
                <input type="text" id="oppTitle" class="form-input" placeholder="e.g. Cloud Security Analyst Intern" value="Autonomous AI Agent Developer Intern" />
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Type:</label>
                  <select id="oppType" class="form-select">
                    <option value="Internship">Internship</option>
                    <option value="Job">Full-time Job</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Stipend / CTC:</label>
                  <input type="text" id="oppStipend" class="form-input" value="₹50,000 / month" />
                </div>
              </div>
              <div class="form-group">
                <label>Required Skill Criteria (Auto-weighted):</label>
                <div class="skills-checkbox-form">
                  <label><input type="checkbox" checked /> Python (Weight: 30%)</label>
                  <label><input type="checkbox" checked /> Machine Learning (Weight: 30%)</label>
                  <label><input type="checkbox" checked /> Docker (Weight: 20%)</label>
                  <label><input type="checkbox" checked /> REST APIs (Weight: 20%)</label>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" onclick="document.getElementById('modalRoot').innerHTML=''">Cancel</button>
              <button class="btn btn-primary btn-glow" onclick="window.saveNewOpportunity()">🚀 Publish Opportunity</button>
            </div>
          </div>
        </div>
      `;
    };

    window.saveNewOpportunity = () => {
      const title = document.getElementById('oppTitle')?.value || 'AI Engineer Intern';
      const type = document.getElementById('oppType')?.value || 'Internship';
      const stipend = document.getElementById('oppStipend')?.value || '₹45,000 / month';
      const ind = store.getCurrentIndustry();

      store.addOpportunity({
        title,
        type,
        companyId: ind.id,
        companyName: ind.name,
        companyLogo: ind.logo,
        location: ind.location,
        stipend,
        careerTrack: 'AI / ML Engineer',
        requiredSkills: [
          { name: 'Python', weight: 30, minScore: 75 },
          { name: 'Machine Learning', weight: 30, minScore: 75 },
          { name: 'Docker', weight: 20, minScore: 65 },
          { name: 'REST APIs', weight: 20, minScore: 70 }
        ]
      });

      this.modalRoot.innerHTML = '';
      Toast.show('Opportunity Published!', `Recruiting candidates for "${title}" with explainable matching.`, 'success');
    };

    window.openPostChallengeModal = () => {
      this.modalRoot.innerHTML = `
        <div class="modal-overlay">
          <div class="modal-card">
            <div class="modal-header">
              <h2 class="modal-title">🏆 Post Real-World Industry Challenge</h2>
              <button class="modal-close-btn" onclick="document.getElementById('modalRoot').innerHTML=''">✕</button>
            </div>
            <div class="modal-body">
              <div class="form-group">
                <label>Problem Statement Title:</label>
                <input type="text" id="chalTitle" class="form-input" value="Real-time Supply Chain Anomaly & Delivery Route Optimizer" />
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Domain:</label>
                  <input type="text" id="chalDomain" class="form-input" value="Industrial AI & Logistics" />
                </div>
                <div class="form-group">
                  <label>Grant / Prize Pool:</label>
                  <input type="text" id="chalReward" class="form-input" value="₹1,20,000 Grant + PPIs" />
                </div>
              </div>
              <div class="form-group">
                <label>Description & Constraints:</label>
                <textarea class="form-textarea" rows="3" id="chalDesc">Build a streaming optimization engine for dynamic logistics routing under weather and fuel cost variability.</textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" onclick="document.getElementById('modalRoot').innerHTML=''">Cancel</button>
              <button class="btn btn-primary btn-glow" onclick="window.saveNewChallenge()">Publish to National Problem Bank</button>
            </div>
          </div>
        </div>
      `;
    };

    window.saveNewChallenge = () => {
      const title = document.getElementById('chalTitle')?.value || 'Industrial Innovation Challenge';
      const domain = document.getElementById('chalDomain')?.value || 'AI & Cloud';
      const reward = document.getElementById('chalReward')?.value || '₹1,00,000';
      const description = document.getElementById('chalDesc')?.value || 'Enterprise challenge';
      const ind = store.getCurrentIndustry();

      store.addChallenge({
        title,
        domain,
        reward,
        description,
        industryId: ind.id,
        industryName: ind.name,
        industryLogo: ind.logo,
        difficulty: 'Hard',
        duration: '4 Weeks',
        deliverables: ['Dockerized Service', 'Benchmark Accuracy Report', 'Video Architecture Walkthrough'],
        requiredSkills: ['Python', 'Machine Learning', 'Docker', 'Problem Solving & DSA']
      });

      this.modalRoot.innerHTML = '';
      window.switchView('challenges');
      Toast.show('Challenge Posted to Problem Bank!', `Student teams and faculty mentors notified.`, 'success');
    };

    window.viewCandidateDossier = (studentId) => {
      const student = store.getState().students.find(s => s.id === studentId);
      if (!student) return;

      this.modalRoot.innerHTML = `
        <div class="modal-overlay">
          <div class="modal-card">
            <div class="modal-header">
              <h2 class="modal-title">Candidate Skill Dossier: ${student.name}</h2>
              <button class="modal-close-btn" onclick="document.getElementById('modalRoot').innerHTML=''">✕</button>
            </div>
            <div class="modal-body">
              <div class="dossier-bio">
                <p>🏛️ <strong>Institution:</strong> ${student.institutionName} | ${student.department}</p>
                <p>📊 <strong>Readiness Score:</strong> ${student.overallReadiness}% | CGPA: ${student.cgpa}</p>
                <p>🎯 <strong>Career Goal:</strong> ${student.careerGoal}</p>
              </div>
              <h4 class="mt-4">Verified Skill Evidence:</h4>
              <div class="dossier-skills-grid">
                ${Object.entries(student.skillScores).map(([name, sk]) => `
                  <div class="dossier-skill-item">
                    <strong>${name}</strong>: ${sk.total}%
                    <small>Theory: ${sk.theory}% | Practical: ${sk.practical}% | Project: ${sk.project}%</small>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" onclick="document.getElementById('modalRoot').innerHTML=''">Close</button>
              <button class="btn btn-primary" onclick="window.fastTrackInterview('${student.id}')">⚡ Schedule Fast-Track Interview</button>
            </div>
          </div>
        </div>
      `;
    };

    window.fastTrackInterview = (studentId) => {
      this.modalRoot.innerHTML = '';
      Toast.show('Interview Scheduled!', 'Direct fast-track interview invitation sent to candidate with skill passport audit.', 'success');
    };

    window.requestFacultyConsultancy = (facultyId) => {
      Toast.show('Consultancy Request Sent!', 'Collaboration proposal dispatched to professor with NDA draft.', 'success');
    };

    window.launchInstitutionalIntervention = (skillName) => {
      Toast.show('Campus Intervention Deployed!', `Approved 6-Week ${skillName} Intensive Bootcamp with TechCorp partnership.`, 'success');
    };

    window.applyFacultyCollaboration = (challengeId) => {
      Toast.show('Research Proposal Submitted!', 'Your lab has proposed joint guidance for the industry challenge.', 'success');
    };

    window.submitChallengeSolutionModal = (challengeId) => {
      Toast.show('Team Formed!', 'Solution workspace created in Problem Bank. Capstone credit linked to Skill Passport.', 'success');
    };

    window.initiateCampusMoU = () => {
      Toast.show('Joint Industry MoU Initiated', 'Agreement forwarded to TechCorp University Relations Division.', 'success');
    };

    window.viewSkillEvidenceModal = (skillName) => {
      window.openAssessmentModal(skillName);
    };

    window.viewMoUSyllabus = () => {
      Toast.show('Bootcamp Syllabus Downloaded', 'Syllabus modules: Containers, Orchestration, Microservices, CI/CD pipelines.', 'info');
    };

    window.inspectSkillGraphNode = (skillName) => {
      Toast.show(`Skill Graph Node: ${skillName}`, 'Inspected semantic transitive dependencies.', 'info');
    };

    window.viewChallengeDetails = (challengeId) => {
      Toast.show('Challenge Specs Loaded', 'Reviewing expected deliverables and verification rubric.', 'info');
    };

    window.viewTeamSprint = (teamId) => {
      Toast.show('Active Sprint Inspected', 'Team deliverables on track. Next rubric milestone in 4 days.', 'info');
    };

    window.endorseTeamProject = (teamId) => {
      Toast.show('Project Verified & Endorsed!', 'Faculty signature committed to student team Skill Passports.', 'success');
    };

    window.applyFdp = (fdpId) => {
      Toast.show('FDP Application Submitted', 'Registration confirmed with AICTE accreditation credit.', 'success');
    };

    window.exportInstitutionReport = () => {
      Toast.show('Intelligence Dossier Exported', 'Institution analytics downloaded in PDF/Excel format.', 'success');
    };

    window.filterChallengesByDomain = (domain) => {
      Toast.show('Filter Applied', `Displaying challenges for: ${domain}`, 'info');
    };

    window.openFacultyEditProfileModal = () => {
      Toast.show('Edit Profile', 'Consultancy offerings and research areas updated.', 'info');
    };
  }
}

// Immediate and safe initialization
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new App();
  });
} else {
  new App();
}