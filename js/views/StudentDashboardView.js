import { store } from '../state/store.js';
import { renderReadinessGauge } from '../components/Gauge.js';
import { renderRadarChart } from '../components/RadarChart.js';
import { renderSkillGrowthTimeline } from '../components/Timeline.js';
import { SkillGapDetectionEngine } from '../engines/SkillGapDetectionEngine.js';
import { RootCauseAnalysisEngine } from '../engines/RootCauseAnalysisEngine.js';
import { AdaptiveInterventionEngine } from '../engines/AdaptiveInterventionEngine.js';
import { OpportunityMatchingEngine } from '../engines/OpportunityMatchingEngine.js';

export function renderStudentDashboardView() {
  const state = store.getState();
  const student = store.getCurrentStudent();

  const gapAnalysis = SkillGapDetectionEngine.analyzeGaps(student.skillScores, student.careerGoal);
  
  const topCriticalGap = gapAnalysis.criticalGaps[0] || gapAnalysis.developingSkills[0] || { name: 'Spring Boot', currentScore: 35 };
  const diagnosis = RootCauseAnalysisEngine.diagnose(topCriticalGap.name, student.skillScores[topCriticalGap.name] || {});
  const recommendedIntervention = AdaptiveInterventionEngine.recommend(topCriticalGap.name, diagnosis);

  const matchedOpportunities = state.opportunities.map(opp => {
    const match = OpportunityMatchingEngine.match(student, opp);
    return { opp, match };
  });
  matchedOpportunities.sort((a, b) => b.match.matchScore - a.match.matchScore);

  const radarData = Object.entries(student.skillScores).slice(0, 6).map(([name, s]) => ({
    name,
    score: s.total
  }));

  const activePlan = student.activeGapClosurePlan || {
    targetCareer: student.careerGoal,
    currentReadiness: student.overallReadiness,
    targetReadiness: 85,
    daysTotal: 30,
    currentDay: 12,
    weeks: [
      { week: 1, title: 'Foundations & Dependency Injection', status: 'Completed', action: 'Build REST Controller', verifiedScore: 65 },
      { week: 2, title: 'Data Persistence with Spring JPA', status: 'In Progress', action: 'High-Throughput CRUD Challenge', verifiedScore: null },
      { week: 3, title: 'Docker Multi-Stage Containerization', status: 'Upcoming', action: 'Compose with MySQL', verifiedScore: null },
      { week: 4, title: 'Live Capstone & Reassessment', status: 'Upcoming', action: 'Deploy onto AWS ECS', verifiedScore: null }
    ]
  };

  return `
    <div class="dashboard-page-wrapper">
      ${state.currentRole === 'student' ? `
        <div class="student-profile-switcher-bar">
          <span class="switcher-label">⚡ Switch Test Student Profile:</span>
          <div class="student-switcher-pills">
            <button class="student-pill-btn ${student.id === 'stu-1' ? 'active' : ''}" onclick="window.selectStudent('stu-1')">
              <span>👨‍💻</span> <strong>Aarav Sharma</strong> <small>(Backend · 68% Ready)</small>
            </button>
            <button class="student-pill-btn ${student.id === 'stu-2' ? 'active' : ''}" onclick="window.selectStudent('stu-2')">
              <span>👩‍💻</span> <strong>Priya Nair</strong> <small>(AI/ML · 86% Ready)</small>
            </button>
            <button class="student-pill-btn ${student.id === 'stu-3' ? 'active' : ''}" onclick="window.selectStudent('stu-3')">
              <span>👨‍💻</span> <strong>Rohan Verma</strong> <small>(Fullstack · 74% Ready)</small>
            </button>
          </div>
        </div>
      ` : `
        <div class="recruiter-inspection-banner">
          <div class="inspection-banner-left">
            <span class="inspection-icon">🏢</span>
            <div>
              <div class="inspection-title">
                <strong>${state.currentPersona.name}</strong> (${state.currentPersona.role.toUpperCase()}) — Candidate Dossier Inspection Mode
              </div>
              <p class="inspection-subtitle">
                Inspecting verified empirical skill rubric, gap analysis, and AI roadmap for candidate:
              </p>
            </div>
          </div>
          <div class="inspection-banner-right">
            <label class="inspection-select-label">Select Student Candidate:</label>
            <select class="candidate-inspection-select" onchange="window.selectStudent(this.value)">
              ${state.students.slice(0, 20).map(s => `
                <option value="${s.id}" ${s.id === student.id ? 'selected' : ''}>
                  ${s.avatar} ${s.name} (${s.overallReadiness}% Readiness | ${s.careerGoal})
                </option>
              `).join('')}
            </select>
          </div>
        </div>
      `}

      <div class="profile-header-card">
        <div class="profile-header-main">
          <div class="profile-avatar-large">${student.avatar}</div>
          <div class="profile-identity">
            <div class="profile-name-row">
              <h2 class="profile-name">${student.name}</h2>
              <span class="verified-passport-badge">🛡️ Verified Skill Passport Active</span>
            </div>
            <p class="profile-subtext">
              ${student.department} | ${student.institutionName} | ${student.year} | CGPA: <strong>${student.cgpa}</strong>
            </p>
            <div class="career-goal-pill">
              <span class="pill-label">🎯 Target Career Goal:</span>
              <select class="career-goal-select" onchange="window.updateStudentCareerGoal(this.value)">
                <option value="Backend Software Engineer" ${student.careerGoal === 'Backend Software Engineer' ? 'selected' : ''}>Backend Software Engineer</option>
                <option value="Fullstack Developer" ${student.careerGoal === 'Fullstack Developer' ? 'selected' : ''}>Fullstack Developer</option>
                <option value="AI / ML Engineer" ${student.careerGoal === 'AI / ML Engineer' ? 'selected' : ''}>AI / ML Engineer</option>
                <option value="DevOps & Cloud Engineer" ${student.careerGoal === 'DevOps & Cloud Engineer' ? 'selected' : ''}>DevOps & Cloud Engineer</option>
                <option value="Data Analyst" ${student.careerGoal === 'Data Analyst' ? 'selected' : ''}>Data Analyst</option>
                <option value="Cybersecurity Specialist" ${student.careerGoal === 'Cybersecurity Specialist' ? 'selected' : ''}>Cybersecurity Specialist</option>
              </select>
            </div>
          </div>
        </div>

        <div class="profile-header-actions">
          <button class="btn btn-primary btn-glow" onclick="window.openAssessmentModal('${topCriticalGap.name}')">
            ⚡ Take Practical Sandbox Challenge
          </button>
          <button class="btn btn-outline" onclick="window.switchView('passport')">
            📄 View Digital Skill Passport
          </button>
        </div>
      </div>

      <div class="dashboard-grid-layout">
        <div class="dashboard-col-left">
          <div class="dash-card">
            <div class="card-header">
              <h3 class="card-title">Overall Career Readiness Score</h3>
              <span class="card-tag">Closed-Loop Verified</span>
            </div>
            <div class="readiness-dual-container">
              <div class="gauge-pane">
                ${renderReadinessGauge(student.overallReadiness, 190, 'Benchmark Readiness')}
                <p class="gauge-caption">Target career benchmark: <strong>80%+</strong></p>
              </div>
              <div class="radar-pane">
                <div class="radar-title-row">
                  <span class="radar-label">Competency Radar</span>
                </div>
                ${renderRadarChart(radarData, 280)}
              </div>
            </div>
          </div>

          <div class="dash-card highlight-border-card">
            <div class="card-header">
              <div class="card-header-icon-title">
                <span class="card-icon">🔍</span>
                <div>
                  <h3 class="card-title">Skill Gap Root Cause Analysis</h3>
                  <p class="card-subtitle">AI diagnostic explaining WHY the skill gap exists and recommending the best intervention.</p>
                </div>
              </div>
              <span class="severity-chip ${topCriticalGap.currentScore < 50 ? 'severe' : 'moderate'}">
                ${topCriticalGap.currentScore < 50 ? 'Critical Skill Gap' : 'Developing Skill'}
              </span>
            </div>

            <div class="root-cause-body">
              <div class="diagnosed-skill-banner">
                <div class="diagnosed-skill-info">
                  <span class="skill-name-lg">${topCriticalGap.name}</span>
                  <span class="skill-score-chip">Current Score: <strong>${topCriticalGap.currentScore}%</strong> (Target: 75%)</span>
                </div>
                <button class="btn btn-sm btn-primary" onclick="window.openAssessmentModal('${topCriticalGap.name}')">
                  🚀 Close Gap Now
                </button>
              </div>

              <div class="pillars-breakdown-grid">
                ${diagnosis.pillars.map(p => `
                  <div class="pillar-mini-card">
                    <div class="pillar-mini-header">
                      <span class="p-name">${p.name}</span>
                      <span class="p-score ${p.score >= 70 ? 'good' : p.score >= 50 ? 'med' : 'low'}">${p.score}%</span>
                    </div>
                    <div class="p-progress-track">
                      <div class="p-progress-bar" style="width: ${p.score}%; background: ${p.score >= 70 ? 'var(--accent-emerald)' : p.score >= 50 ? 'var(--accent-amber)' : 'var(--accent-rose)'};"></div>
                    </div>
                    <span class="p-bench-tag">Target: ${p.benchmark}%</span>
                  </div>
                `).join('')}
              </div>

              <div class="root-cause-alert-box">
                <div class="alert-icon">💡</div>
                <div class="alert-content">
                  <strong>ROOT CAUSE IDENTIFIED:</strong>
                  <p>${diagnosis.primaryRootCause}</p>
                </div>
              </div>

              <div class="recommended-intervention-card">
                <div class="intervention-badge-row">
                  <span class="intervention-tag">🎯 RECOMMENDED INTERVENTION (${recommendedIntervention.timeframe})</span>
                  <span class="intervention-type-chip">${recommendedIntervention.intervention}</span>
                </div>
                <h4 class="intervention-title">${recommendedIntervention.title}</h4>
                <p class="intervention-reason">${recommendedIntervention.reason}</p>
                <div class="action-steps-checklist">
                  ${recommendedIntervention.actionSteps.map(step => `
                    <div class="action-step-item">
                      <span class="step-check">✓</span>
                      <span class="step-text">${step}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="dash-card">
            <div class="card-header">
              <div class="card-header-icon-title">
                <span class="card-icon">📅</span>
                <div>
                  <h3 class="card-title">30-Day Personalized Gap Closure Plan</h3>
                  <p class="card-subtitle">Step-by-step roadmap to achieve 85%+ readiness for ${activePlan.targetOpportunity || activePlan.targetCareer}.</p>
                </div>
              </div>
              <span class="plan-progress-badge">Day ${activePlan.currentDay} of ${activePlan.daysTotal} (40% Complete)</span>
            </div>

            <div class="gap-plan-timeline">
              ${activePlan.weeks.map(w => `
                <div class="plan-week-card ${w.status.toLowerCase().replace(' ', '-')}">
                  <div class="week-header-row">
                    <span class="week-badge">WEEK ${w.week}</span>
                    <span class="week-status-tag ${w.status.toLowerCase().replace(' ', '-')}">${w.status}</span>
                  </div>
                  <h4 class="week-title">${w.title}</h4>
                  <p class="week-action"><strong>Action:</strong> ${w.action}</p>
                  <div class="week-footer">
                    ${w.status === 'Completed' ? `
                      <span class="verified-score-text">✓ Verified Reassessment Score: <strong>${w.verifiedScore}%</strong></span>
                    ` : w.status === 'In Progress' ? `
                      <button class="btn btn-sm btn-primary" onclick="window.openAssessmentModal('${topCriticalGap.name}')">⚡ Take Week ${w.week} Challenge</button>
                    ` : `
                      <span class="upcoming-text">Unlocks on ${w.dueDate || 'Day ' + (w.week * 7)}</span>
                    `}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="dash-card">
            <div class="card-header">
              <div class="card-header-icon-title">
                <span class="card-icon">📈</span>
                <div>
                  <h3 class="card-title">Internship Learning Outcome Tracker</h3>
                  <p class="card-subtitle">Measuring actual employability growth before vs during vs after internship completion.</p>
                </div>
              </div>
              <span class="card-tag">Employability Verified</span>
            </div>

            ${student.internshipOutcome ? `
              <div class="internship-outcome-body">
                <div class="internship-meta-row">
                  <div>
                    <span class="comp-name">${student.internshipOutcome.company}</span>
                    <span class="role-name">${student.internshipOutcome.role} (${student.internshipOutcome.duration})</span>
                  </div>
                  <span class="delta-summary-chip">+22% Avg Growth Delta</span>
                </div>

                <div class="growth-delta-grid">
                  ${Object.entries(student.internshipOutcome.growthDelta).map(([skill, delta]) => {
                    const before = student.internshipOutcome.before[skill] || 50;
                    const after = student.internshipOutcome.after[skill] || 75;
                    return `
                      <div class="growth-delta-card">
                        <div class="growth-skill-name">${skill}</div>
                        <div class="growth-scores-comparison">
                          <span class="before-val">${before}%</span>
                          <span class="arrow-growth">➔</span>
                          <span class="after-val">${after}%</span>
                          <span class="delta-chip">${delta}</span>
                        </div>
                        <div class="delta-progress-track">
                          <div class="delta-progress-fill" style="width: ${after}%;"></div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>

                <div class="mentor-feedback-box">
                  <span class="feedback-icon">💬</span>
                  <div class="feedback-content">
                    <strong>Industry Mentor Evaluation:</strong>
                    <p>"${student.internshipOutcome.mentorFeedback}"</p>
                  </div>
                </div>
              </div>
            ` : `
              <p class="empty-state-text">Complete your first verified internship to unlock longitudinal growth tracking.</p>
            `}
          </div>
        </div>

        <div class="dashboard-col-right">
          <div class="dash-card">
            <div class="card-header">
              <h3 class="card-title">Verified Skill Inventory</h3>
              <span class="verified-count-chip">${Object.keys(student.skillScores).length} Skills Audited</span>
            </div>

            <div class="skills-categorized-list">
              <div class="skill-category-group">
                <div class="cat-title-row">
                  <span class="cat-dot green"></span>
                  <span class="cat-name">Strong Verified Skills (&ge;75%)</span>
                  <span class="cat-count">(${gapAnalysis.strongSkills.length})</span>
                </div>
                <div class="skill-pills-row">
                  ${gapAnalysis.strongSkills.map(s => `
                    <div class="skill-verified-pill" onclick="window.viewSkillEvidenceModal('${s.name}')">
                      <span class="p-name">${s.name}</span>
                      <span class="p-score">${s.currentScore}%</span>
                      <span class="p-conf ${s.confidence.toLowerCase()}">${s.confidence}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="skill-category-group">
                <div class="cat-title-row">
                  <span class="cat-dot amber"></span>
                  <span class="cat-name">Developing Skills (50-74%)</span>
                  <span class="cat-count">(${gapAnalysis.developingSkills.length})</span>
                </div>
                <div class="skill-pills-row">
                  ${gapAnalysis.developingSkills.map(s => `
                    <div class="skill-verified-pill dev" onclick="window.openAssessmentModal('${s.name}')">
                      <span class="p-name">${s.name}</span>
                      <span class="p-score">${s.currentScore}%</span>
                      <span class="p-action-hint">⚡ Test</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="skill-category-group">
                <div class="cat-title-row">
                  <span class="cat-dot red"></span>
                  <span class="cat-name">Critical Skill Gaps (&lt;50%)</span>
                  <span class="cat-count">(${gapAnalysis.criticalGaps.length})</span>
                </div>
                <div class="skill-pills-row">
                  ${gapAnalysis.criticalGaps.map(s => `
                    <div class="skill-verified-pill crit" onclick="window.openAssessmentModal('${s.name}')">
                      <span class="p-name">${s.name}</span>
                      <span class="p-score">${s.currentScore}%</span>
                      <span class="p-action-hint">⚡ Close Gap</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="dash-card">
            <div class="card-header">
              <div class="card-header-icon-title">
                <span class="card-icon">💼</span>
                <div>
                  <h3 class="card-title">Explainable Matched Opportunities</h3>
                  <p class="card-subtitle">Transparent matching with mathematical breakdown and What-If simulator.</p>
                </div>
              </div>
              <span class="card-tag">Fair Matching Verified</span>
            </div>

            <div class="opportunities-cards-list">
              ${matchedOpportunities.slice(0, 4).map(({ opp, match }) => `
                <div class="opportunity-match-card">
                  <div class="opp-top-row">
                    <div class="opp-company-branding">
                      <span class="opp-logo">${opp.companyLogo || '⚡'}</span>
                      <div>
                        <h4 class="opp-title">${opp.title}</h4>
                        <span class="opp-company">${opp.companyName} | ${opp.location}</span>
                      </div>
                    </div>
                    <div class="opp-score-badge ${match.matchScore >= 80 ? 'high' : match.matchScore >= 65 ? 'med' : 'low'}">
                      ${match.matchScore}% Match
                    </div>
                  </div>

                  <div class="opp-explain-breakdown">
                    <span class="explain-label">Explainable Match Breakdown:</span>
                    <div class="points-chips-row">
                      <span class="point-chip">+${match.breakdown.technical.points} Tech</span>
                      <span class="point-chip">+${match.breakdown.practical.points} Practical</span>
                      <span class="point-chip">+${match.breakdown.projects.points} Projects</span>
                      <span class="point-chip">+${match.breakdown.assessment.points} Assess</span>
                      <span class="point-chip">+${match.breakdown.eligibility.points} Elig</span>
                      <span class="point-chip">+${match.breakdown.careerInterest.points} Interest</span>
                    </div>
                  </div>

                  ${match.missingSkills.length > 0 ? `
                    <div class="opp-missing-skills">
                      <span class="missing-label">Skill Gaps to Close:</span>
                      <span class="missing-tags">${match.missingSkills.map(m => `<strong>${m.name}</strong> (Req: ${m.required}%)`).join(', ')}</span>
                    </div>
                  ` : ''}

                  <div class="opp-actions-footer">
                    <button class="btn btn-sm btn-secondary" onclick="window.openSimulatorModal('${opp.id}')">
                      🔮 Simulate Readiness (${match.matchScore}% ➔ 84%+)
                    </button>
                    <button class="btn btn-sm btn-primary" onclick="window.applyOpportunity('${opp.id}')">
                      Apply with Skill Passport
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="dash-card">
            <div class="card-header">
              <h3 class="card-title">Skill Growth Timeline</h3>
              <span class="card-tag">Chronological Verified History</span>
            </div>
            ${renderSkillGrowthTimeline(student.skillGrowthHistory)}
          </div>
        </div>
      </div>
    </div>
  `;
}