import { store } from '../state/store.js';
import { FacultyMatchingEngine } from '../engines/FacultyMatchingEngine.js';

export function renderFacultyDashboardView() {
  const state = store.getState();
  const faculty = store.getCurrentFaculty();

  const challengeMatches = state.challenges.map(challenge => {
    const matches = FacultyMatchingEngine.matchProblem(challenge, [faculty]);
    return {
      challenge,
      matchResult: matches[0] || { matchScore: 75, reasons: ['Relevant domain expertise'] }
    };
  });
  challengeMatches.sort((a, b) => b.matchResult.matchScore - a.matchResult.matchScore);

  return `
    <div class="dashboard-page-wrapper">
      <div class="profile-header-card faculty-theme">
        <div class="profile-header-main">
          <div class="profile-avatar-large">${faculty.avatar}</div>
          <div class="profile-identity">
            <div class="profile-name-row">
              <h2 class="profile-name">${faculty.name}</h2>
              <span class="verified-passport-badge faculty-badge">👨‍🏫 Verified Academic Researcher</span>
            </div>
            <p class="profile-subtext">
              ${faculty.designation} | ${faculty.department} | ${faculty.institutionName}
            </p>
            <div class="expertise-pills-row">
              ${(faculty.expertise || []).map(exp => `<span class="faculty-exp-pill">${exp}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="profile-header-actions">
          <button class="btn btn-primary btn-glow" onclick="window.switchView('challenges')">
            🏆 Explore Industry Problem Bank
          </button>
          <button class="btn btn-outline" onclick="window.openFacultyEditProfileModal()">
            ✏️ Edit Expertise Profile
          </button>
        </div>
      </div>

      <div class="metrics-kpi-grid">
        <div class="kpi-card">
          <div class="kpi-icon blue">📚</div>
          <div class="kpi-content">
            <span class="kpi-label">Peer-Reviewed Publications</span>
            <h3 class="kpi-value">${faculty.publicationsCount} Papers</h3>
            <span class="kpi-trend">Scopus / IEEE Indexed</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon green">💡</div>
          <div class="kpi-content">
            <span class="kpi-label">Granted Patents</span>
            <h3 class="kpi-value">${faculty.patentsCount} Patents</h3>
            <span class="kpi-trend positive">DeepTech & AI Inventions</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon purple">🤝</div>
          <div class="kpi-content">
            <span class="kpi-label">Industry Consultancies</span>
            <h3 class="kpi-value">${faculty.consultancyCount} Completed</h3>
            <span class="kpi-trend">Active: TechCorp AI</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon cyan">🎓</div>
          <div class="kpi-content">
            <span class="kpi-label">FDPs Conducted & Trained</span>
            <h3 class="kpi-value">${faculty.fdpCompleted} Programs</h3>
            <span class="kpi-trend positive">National Level Masterclasses</span>
          </div>
        </div>
      </div>

      <div class="dashboard-grid-layout">
        <div class="dashboard-col-left">
          <div class="dash-card">
            <div class="card-header">
              <div class="card-header-icon-title">
                <span class="card-icon">⚡</span>
                <div>
                  <h3 class="card-title">AI-Matched Industry Problem Statements</h3>
                  <p class="card-subtitle">Real enterprise challenges seeking research collaboration and faculty mentorship.</p>
                </div>
              </div>
              <span class="card-tag">Problem Bank Matching Engine</span>
            </div>

            <div class="matched-problems-list">
              ${challengeMatches.map(({ challenge, matchResult }) => `
                <div class="industry-problem-match-card">
                  <div class="problem-top-row">
                    <div class="problem-branding">
                      <span class="prob-logo">${challenge.industryLogo || '☀️'}</span>
                      <div>
                        <h4 class="problem-title">${challenge.title}</h4>
                        <span class="prob-company">${challenge.industryName} | Domain: <strong>${challenge.domain}</strong></span>
                      </div>
                    </div>
                    <div class="prob-match-score ${matchResult.matchScore >= 85 ? 'high' : 'med'}">
                      ${matchResult.matchScore}% Match
                    </div>
                  </div>

                  <p class="problem-desc-text">${challenge.description}</p>

                  <div class="problem-deliverables-box">
                    <span class="deliv-label">Expected Deliverables:</span>
                    <ul class="deliv-list">
                      ${challenge.deliverables.map(d => `<li>• ${d}</li>`).join('')}
                    </ul>
                  </div>

                  <div class="problem-match-reasons-box">
                    <strong>WHY RECOMMENDED FOR YOUR LAB:</strong>
                    <ul class="reasons-list">
                      ${matchResult.reasons.map(r => `<li>💡 ${r}</li>`).join('')}
                    </ul>
                  </div>

                  <div class="problem-actions-footer">
                    <div class="grant-pill">💰 Reward: <strong>${challenge.reward}</strong></div>
                    <button class="btn btn-sm btn-primary btn-glow" onclick="window.applyFacultyCollaboration('${challenge.id}')">
                      🤝 Propose Research Collaboration & Mentor Student Team
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="dashboard-col-right">
          <div class="dash-card">
            <div class="card-header">
              <h3 class="card-title">Student Challenge Teams Under Guidance</h3>
              <span class="card-tag">Mentorship Hub</span>
            </div>

            <div class="mentorship-teams-list">
              <div class="mentorship-team-card">
                <div class="team-header-row">
                  <span class="team-name">Team SolarPulse (4 Students)</span>
                  <span class="team-status active">Active Sprint</span>
                </div>
                <p class="team-subtext">Challenge: Solar Micro-Grid Anomaly Engine</p>
                <div class="team-progress-track">
                  <div class="team-progress-bar" style="width: 65%;"></div>
                </div>
                <div class="team-actions-row">
                  <span>Lead: Aarav Sharma (CSE)</span>
                  <button class="btn btn-sm btn-outline" onclick="window.viewTeamSprint('solar-pulse')">Inspect Code & Rubric</button>
                </div>
              </div>

              <div class="mentorship-team-card">
                <div class="team-header-row">
                  <span class="team-name">Team BioVision (3 Students)</span>
                  <span class="team-status submitted">Submitted for Review</span>
                </div>
                <p class="team-subtext">Challenge: Clinical Note NLP Entity Extractor</p>
                <div class="team-progress-track">
                  <div class="team-progress-bar" style="width: 100%; background: var(--accent-emerald);"></div>
                </div>
                <div class="team-actions-row">
                  <span>Lead: Diya Patel (AI/DS)</span>
                  <button class="btn btn-sm btn-primary" onclick="window.endorseTeamProject('biovision')">Verify & Endorse</button>
                </div>
              </div>
            </div>
          </div>

          <div class="dash-card">
            <div class="card-header">
              <h3 class="card-title">FDP & Industrial Sabbaticals</h3>
              <span class="card-tag">Capacity Building</span>
            </div>

            <div class="fdp-opportunities-list">
              <div class="fdp-card">
                <span class="fdp-badge">CloudScale Networks</span>
                <h4 class="fdp-title">Faculty Immersion in Hyperscale Kubernetes & SRE</h4>
                <p class="fdp-desc">4-Week paid industrial sabbatical for computer science faculty to experience production site reliability workflows.</p>
                <button class="btn btn-sm btn-outline" onclick="window.applyFdp('fdp-1')">Apply for Sabbatical</button>
              </div>

              <div class="fdp-card">
                <span class="fdp-badge">TechCorp AI</span>
                <h4 class="fdp-title">National FDP on Generative AI & Model Evaluation</h4>
                <p class="fdp-desc">5-Day AICTE approved certification for engineering educators.</p>
                <button class="btn btn-sm btn-outline" onclick="window.applyFdp('fdp-2')">Register as Trainer</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}