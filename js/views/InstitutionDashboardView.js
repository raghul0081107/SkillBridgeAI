import { store } from '../state/store.js';
import { InstitutionTwinEngine } from '../engines/InstitutionTwinEngine.js';
import { renderDepartmentSkillHeatmap } from '../components/Heatmap.js';

export function renderInstitutionDashboardView() {
  const state = store.getState();
  const institution = store.getCurrentInstitution();
  const analytics = InstitutionTwinEngine.analyzeInstitution(institution, state.students);

  return `
    <div class="dashboard-page-wrapper">
      <div class="profile-header-card institution-theme">
        <div class="profile-header-main">
          <div class="profile-avatar-large">${institution.avatar}</div>
          <div class="profile-identity">
            <div class="profile-name-row">
              <h2 class="profile-name">${institution.name}</h2>
              <span class="verified-passport-badge institution-badge">🏛️ Accredited Institution (${institution.tier})</span>
            </div>
            <p class="profile-subtext">
              Dean of Academics & Placement: <strong>${institution.deanName}</strong> (${institution.deanEmail}) | Location: ${institution.location}
            </p>
            <div class="institution-quick-tags">
              <span>📍 Departments: ${institution.departments.join(' • ')}</span>
            </div>
          </div>
        </div>

        <div class="profile-header-actions">
          <button class="btn btn-primary btn-glow" onclick="window.launchInstitutionalIntervention('Cloud Computing')">
            🚀 Launch AI-Recommended Bootcamp
          </button>
          <button class="btn btn-outline" onclick="window.exportInstitutionReport()">
            📊 Export Skill Intelligence Dossier
          </button>
        </div>
      </div>

      <div class="metrics-kpi-grid">
        <div class="kpi-card">
          <div class="kpi-icon blue">👨‍🎓</div>
          <div class="kpi-content">
            <span class="kpi-label">Audited Student Cohort</span>
            <h3 class="kpi-value">${institution.totalStudents} Students</h3>
            <span class="kpi-trend">100% Verified Profiles</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon green">📈</div>
          <div class="kpi-content">
            <span class="kpi-label">Average Skill Readiness</span>
            <h3 class="kpi-value">${analytics.averageReadiness}%</h3>
            <span class="kpi-trend positive">+8% YoY Improvement</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon purple">💼</div>
          <div class="kpi-content">
            <span class="kpi-label">Placement Readiness Rate</span>
            <h3 class="kpi-value">${analytics.placementReadiness}%</h3>
            <span class="kpi-trend positive">&ge;75% Career Benchmark</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon cyan">🤝</div>
          <div class="kpi-content">
            <span class="kpi-label">Internship Participation</span>
            <h3 class="kpi-value">${analytics.internshipParticipation}%</h3>
            <span class="kpi-trend">Industry Verified Outcomes</span>
          </div>
        </div>
      </div>

      ${analytics.criticalAlerts.length > 0 ? `
        <div class="critical-alert-banner-box">
          <div class="alert-banner-icon">🚨</div>
          <div class="alert-banner-content">
            <div class="alert-banner-title">
              CRITICAL INSTITUTIONAL SKILL GAP DETECTED: <strong>${analytics.criticalAlerts[0].skillName}</strong>
            </div>
            <p class="alert-banner-desc">
              Industry demand for <strong>${analytics.criticalAlerts[0].skillName}</strong> is <strong>${analytics.criticalAlerts[0].industryDemand}%</strong>, but institution-wide student readiness is only <strong>${analytics.criticalAlerts[0].institutionReadiness}%</strong> (Gap = ${analytics.criticalAlerts[0].gap}%).
            </p>
            <div class="alert-recommended-actions-grid">
              ${analytics.criticalAlerts[0].recommendedActions.map(act => `
                <div class="alert-action-chip">✓ ${act}</div>
              `).join('')}
            </div>
          </div>
          <button class="btn btn-sm btn-primary alert-cta-btn" onclick="window.launchInstitutionalIntervention('${analytics.criticalAlerts[0].skillName}')">
            Deploy Campus Intervention
          </button>
        </div>
      ` : ''}

      <div class="dashboard-grid-layout">
        <div class="dashboard-col-left">
          <div class="dash-card">
            <div class="card-header">
              <div class="card-header-icon-title">
                <span class="card-icon">📊</span>
                <div>
                  <h3 class="card-title">Live Industry Demand vs Student Readiness</h3>
                  <p class="card-subtitle">Real-time gap intelligence comparing enterprise demand against student cohort scores.</p>
                </div>
              </div>
              <span class="card-tag">Live Market Telemetry</span>
            </div>

            <div class="demand-vs-readiness-table-container">
              <table class="demand-table">
                <thead>
                  <tr>
                    <th>Skill Domain</th>
                    <th>Industry Demand</th>
                    <th>Institution Readiness</th>
                    <th>Identified Gap</th>
                    <th>Status & Severity</th>
                  </tr>
                </thead>
                <tbody>
                  ${analytics.skillAnalytics.slice(0, 8).map(sk => `
                    <tr>
                      <td><strong>${sk.skillName}</strong> <span class="sub-cat">(${sk.category})</span></td>
                      <td>
                        <div class="demand-bar-cell">
                          <span>${sk.industryDemand}%</span>
                          <div class="mini-track"><div class="mini-bar blue" style="width: ${sk.industryDemand}%;"></div></div>
                        </div>
                      </td>
                      <td>
                        <div class="demand-bar-cell">
                          <span>${sk.institutionReadiness}%</span>
                          <div class="mini-track"><div class="mini-bar green" style="width: ${sk.institutionReadiness}%;"></div></div>
                        </div>
                      </td>
                      <td>
                        <span class="gap-val ${sk.gap >= 35 ? 'severe' : sk.gap >= 15 ? 'med' : 'low'}">
                          ${sk.gap > 0 ? `-${sk.gap}%` : 'Optimal'}
                        </span>
                      </td>
                      <td>
                        <span class="severity-badge ${sk.isCriticalGap ? 'critical' : sk.gap >= 15 ? 'developing' : 'optimal'}">
                          ${sk.status}
                        </span>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="dash-card">
            <div class="card-header">
              <div class="card-header-icon-title">
                <span class="card-icon">🏢</span>
                <div>
                  <h3 class="card-title">Institution Skill Twin: Strengths, Weaknesses & Industry MoUs</h3>
                  <p class="card-subtitle">AI-matched corporate collaboration programs to eliminate systemic curriculum gaps.</p>
                </div>
              </div>
              <span class="card-tag">Skill Twin Engine</span>
            </div>

            <div class="skill-twin-body">
              <div class="twin-strengths-weakness-grid">
                <div class="twin-pane strength">
                  <h4>🌟 Core Institutional Strengths</h4>
                  <ul class="twin-list">
                    ${(institution.topStrengths || []).map(st => `<li>✓ ${st} (Cohort Readiness &gt; 80%)</li>`).join('')}
                  </ul>
                </div>
                <div class="twin-pane weakness">
                  <h4>⚠️ Priority Development Areas</h4>
                  <ul class="twin-list">
                    ${(institution.weakAreas || []).map(wa => `<li>✗ ${wa} (Severe Industry Gap Detected)</li>`).join('')}
                  </ul>
                </div>
              </div>

              <div class="twin-collab-box">
                <div class="collab-header">
                  <span class="collab-badge">🤝 COLLABORATION OPPORTUNITY DETECTED</span>
                  <h4>TechCorp Cloud & AI Systems ✕ ${institution.name}</h4>
                </div>
                <p class="collab-desc">
                  TechCorp requires 40+ Cloud & DevOps engineers this quarter. NIT Apex exhibits a 57% readiness gap in Cloud. 
                  Recommended: Launch a 6-Week co-certified Cloud Immersion Bootcamp with direct hiring fast-track.
                </p>
                <div class="collab-actions-row">
                  <button class="btn btn-sm btn-primary" onclick="window.initiateCampusMoU('collab-1')">
                    ✍️ Initiate Joint Industry MoU
                  </button>
                  <button class="btn btn-sm btn-outline" onclick="window.viewMoUSyllabus()">
                    View Bootcamp Syllabus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="dashboard-col-right">
          <div class="dash-card">
            <div class="card-header">
              <h3 class="card-title">Department-wise Skill Gap Heatmap</h3>
              <span class="card-tag">Interactive Matrix</span>
            </div>
            ${renderDepartmentSkillHeatmap()}
          </div>

          <div class="dash-card">
            <div class="card-header">
              <h3 class="card-title">Batch & Cohort Readiness Trends</h3>
              <span class="card-tag">Longitudinal Intelligence</span>
            </div>

            <div class="batch-trends-list">
              <div class="batch-trend-item">
                <div class="batch-title-row">
                  <span class="b-name">Class of 2025 (4th Year)</span>
                  <span class="b-score">86% Ready</span>
                </div>
                <div class="b-progress"><div class="b-fill" style="width: 86%; background: var(--accent-emerald);"></div></div>
                <span class="b-sub">142 Offers secured | 94% Verified Passports Active</span>
              </div>

              <div class="batch-trend-item">
                <div class="batch-title-row">
                  <span class="b-name">Class of 2026 (3rd Year)</span>
                  <span class="b-score">68% Ready</span>
                </div>
                <div class="b-progress"><div class="b-fill" style="width: 68%; background: var(--accent-amber);"></div></div>
                <span class="b-sub">Targeting 85% by Q3 through 30-day gap closure plans</span>
              </div>

              <div class="batch-trend-item">
                <div class="batch-title-row">
                  <span class="b-name">Class of 2027 (2nd Year)</span>
                  <span class="b-score">54% Ready</span>
                </div>
                <div class="b-progress"><div class="b-fill" style="width: 54%; background: var(--accent-cyan);"></div></div>
                <span class="b-sub">Foundational practical programming and DSA tracks active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}