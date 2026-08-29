import { store } from '../state/store.js';
import { OpportunityMatchingEngine } from '../engines/OpportunityMatchingEngine.js';
import { FacultyMatchingEngine } from '../engines/FacultyMatchingEngine.js';

export function renderIndustryDashboardView() {
  const state = store.getState();
  const industry = store.getCurrentIndustry();
  const activeOpp = state.opportunities.find(o => o.companyId === industry.id) || state.opportunities[0];

  const candidateRankings = state.students.map(student => {
    const match = OpportunityMatchingEngine.match(student, activeOpp);
    return { student, match };
  });
  candidateRankings.sort((a, b) => b.match.matchScore - a.match.matchScore);

  const topCandidates = candidateRankings.slice(0, 8);
  const highReadinessCount = candidateRankings.filter(c => c.match.matchScore >= 80).length;

  const sampleProblem = {
    title: 'High-Throughput Real-Time Algorithmic Fraud Detection Gateway',
    domain: 'FinTech & Distributed Systems',
    requiredSkills: ['Java', 'Spring Boot', 'SQL', 'Problem Solving & DSA'],
    description: 'High-frequency transaction stream anomaly detection with sub-30ms latency constraint.'
  };
  const matchedFaculty = FacultyMatchingEngine.matchProblem(sampleProblem, state.faculty).slice(0, 3);

  return `
    <div class="dashboard-page-wrapper">
      <div class="profile-header-card industry-theme">
        <div class="profile-header-main">
          <div class="profile-avatar-large">${industry.logo}</div>
          <div class="profile-identity">
            <div class="profile-name-row">
              <h2 class="profile-name">${industry.name}</h2>
              <span class="verified-passport-badge recruiter-badge">🏢 Verified Industry Partner</span>
            </div>
            <p class="profile-subtext">
              ${industry.domain} | Recruiter: <strong>${industry.recruiterName}</strong> (${industry.recruiterRole}) | Location: ${industry.location}
            </p>
            <div class="industry-stats-quick">
              <span>👥 Active Hires This Year: <strong>${industry.hiresThisYear}</strong></span>
              <span>🤝 Campus MoUs: <strong>${industry.collaborationsCount}</strong></span>
            </div>
          </div>
        </div>

        <div class="profile-header-actions">
          <button class="btn btn-primary btn-glow" onclick="window.openPostOpportunityModal()">
            ➕ Post New Opportunity
          </button>
          <button class="btn btn-outline" onclick="window.openPostChallengeModal()">
            🏆 Post Industry Challenge
          </button>
        </div>
      </div>

      <div class="metrics-kpi-grid">
        <div class="kpi-card">
          <div class="kpi-icon blue">👥</div>
          <div class="kpi-content">
            <span class="kpi-label">Audited Candidate Pool</span>
            <h3 class="kpi-value">${state.students.length} Students</h3>
            <span class="kpi-trend">Across 5 Verified Institutions</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon green">⚡</div>
          <div class="kpi-content">
            <span class="kpi-label">High-Readiness Candidates</span>
            <h3 class="kpi-value">${highReadinessCount} Candidates</h3>
            <span class="kpi-trend positive">&ge;80% Verified Skill Benchmark</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon purple">🎯</div>
          <div class="kpi-content">
            <span class="kpi-label">Active Company Postings</span>
            <h3 class="kpi-value">${state.opportunities.filter(o => o.companyId === industry.id).length || 3} Roles</h3>
            <span class="kpi-trend">Internships & Full-time</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon cyan">🔬</div>
          <div class="kpi-content">
            <span class="kpi-label">Problem Bank Submissions</span>
            <h3 class="kpi-value">16 Teams</h3>
            <span class="kpi-trend positive">Active Student/Faculty Teams</span>
          </div>
        </div>
      </div>

      <div class="dash-card">
        <div class="card-header">
          <div class="card-header-icon-title">
            <span class="card-icon">🎯</span>
            <div>
              <h3 class="card-title">Top Verified Candidate Matches for "${activeOpp.title}"</h3>
              <p class="card-subtitle">Candidates filtered by verified multi-source skill scores, code sandbox proofs, and mentor audits.</p>
            </div>
          </div>
          <div class="card-header-actions">
            <span class="card-tag">Explainable Match Engine</span>
          </div>
        </div>

        <div class="candidates-table-container">
          <table class="candidates-audit-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Institution / Dept</th>
                <th>Career Readiness</th>
                <th>Match Score & Breakdown</th>
                <th>Verified Skills & Confidence</th>
                <th>Verified Projects</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${topCandidates.map(({ student, match }) => {
                const verifiedProjs = (student.verifiedProjects || []).slice(0, 2);

                return `
                  <tr>
                    <td>
                      <div class="candidate-identity-cell">
                        <span class="candidate-avatar">${student.avatar}</span>
                        <div>
                          <span class="candidate-name">${student.name}</span>
                          <span class="candidate-cgpa">CGPA: ${student.cgpa} | ${student.year.split(' ')[0]}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div class="inst-cell">
                        <span class="inst-name">${student.institutionName}</span>
                        <span class="dept-name">${student.department}</span>
                      </div>
                    </td>
                    <td>
                      <div class="readiness-chip ${student.overallReadiness >= 80 ? 'high' : student.overallReadiness >= 65 ? 'med' : 'low'}">
                        ${student.overallReadiness}%
                      </div>
                    </td>
                    <td>
                      <div class="match-score-cell">
                        <span class="match-pct ${match.matchScore >= 80 ? 'high' : match.matchScore >= 65 ? 'med' : 'low'}">
                          ${match.matchScore}% Match
                        </span>
                        <div class="points-chips-row compact">
                          <span class="point-chip">+${match.breakdown.technical.points} Tech</span>
                          <span class="point-chip">+${match.breakdown.practical.points} Pract</span>
                          <span class="point-chip">+${match.breakdown.projects.points} Proj</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div class="verified-skills-chips">
                        ${Object.entries(student.skillScores).slice(0, 3).map(([skName, sk]) => `
                          <span class="skill-audit-badge ${sk.confidence.toLowerCase()}">
                            ${skName}: ${sk.total}% (${sk.confidence})
                          </span>
                        `).join('')}
                      </div>
                    </td>
                    <td>
                      <div class="projects-cell">
                        ${verifiedProjs.map(p => `
                          <span class="project-tag" title="Verified by ${p.verifiedBy}">📂 ${p.title}</span>
                        `).join('')}
                      </div>
                    </td>
                    <td>
                      <div class="candidate-actions-btn-group">
                        <button class="btn btn-sm btn-primary" onclick="window.inspectStudentProfile('${student.id}')" title="Open full student dashboard and AI roadmap">
                          🔍 Full Profile
                        </button>
                        <button class="btn btn-sm btn-outline" onclick="window.viewCandidateDossier('${student.id}')" title="Quick evidence summary">
                          Dossier
                        </button>
                        <button class="btn btn-sm btn-outline" onclick="window.fastTrackInterview('${student.id}')">
                          Fast-Track
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="dash-card">
        <div class="card-header">
          <div class="card-header-icon-title">
            <span class="card-icon">👨‍🏫</span>
            <div>
              <h3 class="card-title">Recommended Academic Research & Faculty Partners</h3>
              <p class="card-subtitle">AI matched faculty experts aligned with "${sampleProblem.title}"</p>
            </div>
          </div>
          <span class="card-tag">Expertise Matching Engine</span>
        </div>

        <div class="faculty-matches-grid">
          ${matchedFaculty.map(({ faculty, matchScore, matchedSkills, reasons }) => `
            <div class="faculty-match-card">
              <div class="fac-match-top">
                <div class="fac-avatar-lg">${faculty.avatar}</div>
                <div>
                  <h4 class="fac-name">${faculty.name}</h4>
                  <span class="fac-title">${faculty.designation}</span>
                  <span class="fac-inst">${faculty.institutionName}</span>
                </div>
                <div class="fac-match-badge">${matchScore}% Match</div>
              </div>

              <div class="fac-expertise-tags">
                ${matchedSkills.map(sk => `<span class="fac-skill-chip">✓ ${sk}</span>`).join('')}
              </div>

              <div class="fac-match-reasons">
                ${reasons.map(r => `<div class="fac-reason-item">💡 ${r}</div>`).join('')}
              </div>

              <div class="fac-action-row">
                <button class="btn btn-sm btn-primary" onclick="window.requestFacultyConsultancy('${faculty.id}')">
                  🤝 Request Consultancy / Research MoU
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}