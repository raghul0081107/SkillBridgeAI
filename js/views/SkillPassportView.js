import { store } from '../state/store.js';
import { renderReadinessGauge } from '../components/Gauge.js';
import { renderSkillGrowthTimeline } from '../components/Timeline.js';
import { EvidenceVerificationEngine } from '../engines/EvidenceVerificationEngine.js';

export function renderSkillPassportView() {
  const state = store.getState();
  const student = store.getCurrentStudent();
  const privacy = student.privacySettings || {
    profileVisibility: 'Industry Only',
    showAcademicMarks: true,
    showPhoneNumber: false,
    showPersonalDetails: false,
    showVerifiedProjects: true,
    showCertificates: true,
    showGrowthTimeline: true
  };

  return `
    <div class="dashboard-page-wrapper">
      ${state.currentRole !== 'student' ? `
        <div class="recruiter-inspection-banner">
          <div class="inspection-banner-left">
            <span class="inspection-icon">🛡️</span>
            <div>
              <div class="inspection-title">
                <strong>${state.currentPersona.name}</strong> — Auditing Digital Skill Passport
              </div>
              <p class="inspection-subtitle">
                Cryptographically verifiable, tamper-evident skills rubric for candidate:
              </p>
            </div>
          </div>
          <div class="inspection-banner-right">
            <label class="inspection-select-label">Switch Passport Dossier:</label>
            <select class="candidate-inspection-select" onchange="window.selectStudent(this.value)">
              ${state.students.slice(0, 20).map(s => `
                <option value="${s.id}" ${s.id === student.id ? 'selected' : ''}>
                  ${s.avatar} ${s.name} (${s.overallReadiness}% Readiness | ${s.careerGoal})
                </option>
              `).join('')}
            </select>
          </div>
        </div>
      ` : ''}

      <div class="passport-action-header no-print">
        <div class="passport-header-left">
          <button class="btn btn-sm btn-outline mb-2" onclick="window.switchView('student')">
            ← Back to Student Dashboard
          </button>
          <div class="d-flex align-center gap-2">
            <span class="modal-badge-chip">🛡️ Tamper-Evident Credential</span>
          </div>
          <h1 class="bank-title">Dynamic Digital Skill Passport</h1>
          <p class="bank-subtitle">
            An immutable, continuously verified record of practical capabilities, project artifacts, and industry endorsements for <strong>${student.name}</strong>.
          </p>
        </div>
        <div class="passport-header-actions">
          <button class="btn btn-secondary" onclick="window.generateShareablePassportLink('${student.id}')">
            🔗 Generate Shareable Link
          </button>
          <button class="btn btn-primary btn-glow" onclick="window.printPassportDossier()">
            🖨️ Export Verified PDF Dossier
          </button>
        </div>
      </div>

      <div class="passport-document-card" id="printablePassport">
        <div class="passport-doc-header">
          <div class="passport-branding-left">
            <div class="passport-emblem">🇮🇳</div>
            <div>
              <h2 class="passport-system-title">SKILLBRIDGE AI NATIONAL CREDENTIAL REGISTRY</h2>
              <span class="passport-cert-id">CERT-ID: SB-IND-2026-${student.id.toUpperCase()}-VERIFIED</span>
            </div>
          </div>
          <div class="passport-status-chip">
            <span class="shield-icon">🛡️</span>
            <span>MULTI-SOURCE VERIFIED</span>
          </div>
        </div>

        <div class="passport-bio-grid">
          <div class="passport-avatar-box">
            <div class="passport-avatar-display">${student.avatar}</div>
            <span class="passport-tier-tag">TIER 1 CANDIDATE</span>
          </div>

          <div class="passport-info-details">
            <h2 class="passport-student-name">${student.name}</h2>
            <div class="passport-academic-meta">
              <p>🏛️ <strong>Institution:</strong> ${student.institutionName}</p>
              <p>📚 <strong>Department:</strong> ${student.department}</p>
              <p>🎓 <strong>Cohort:</strong> ${student.year}</p>
              ${privacy.showAcademicMarks ? `<p>📊 <strong>Cumulative CGPA:</strong> ${student.cgpa} / 10.0</p>` : ''}
              ${privacy.showPhoneNumber ? `<p>📞 <strong>Verified Contact:</strong> ${student.phone}</p>` : ''}
            </div>
            <div class="passport-target-goal-badge">
              🎯 Verified Career Track: <strong>${student.careerGoal}</strong>
            </div>
          </div>

          <div class="passport-score-gauge-box">
            ${renderReadinessGauge(student.overallReadiness, 160, 'Verified Readiness')}
          </div>
        </div>

        <div class="passport-section">
          <div class="passport-section-title-row">
            <h3 class="passport-section-title">1. Verified Skill Inventory & Multi-Source Evidence Rubric</h3>
            <span class="formula-tag">Theory 20% | Practical 25% | Project 20% | Mentor 15% | Internship 10% | Industry 10%</span>
          </div>

          <div class="passport-skills-table-container">
            <table class="passport-table">
              <thead>
                <tr>
                  <th>Skill Name</th>
                  <th>Theory (20%)</th>
                  <th>Practical (25%)</th>
                  <th>Project (20%)</th>
                  <th>Mentor (15%)</th>
                  <th>Internship (10%)</th>
                  <th>Industry (10%)</th>
                  <th>Final Score</th>
                  <th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                ${Object.entries(student.skillScores).map(([name, s]) => {
                  const badge = EvidenceVerificationEngine.getVerificationBadge(s);

                  return `
                    <tr>
                      <td>
                        <strong>${name}</strong>
                        <div class="evidence-sub-badge">${badge.label}</div>
                      </td>
                      <td>${s.theory || 0}%</td>
                      <td><strong>${s.practical || 0}%</strong></td>
                      <td>${s.project || 0}%</td>
                      <td>${s.mentor || 0}%</td>
                      <td>${s.internship || 0}%</td>
                      <td>${s.industry || 0}%</td>
                      <td>
                        <span class="passport-score-bold ${s.total >= 80 ? 'high' : s.total >= 60 ? 'med' : 'low'}">
                          ${s.total}%
                        </span>
                      </td>
                      <td>
                        <span class="passport-conf-badge ${s.confidence.toLowerCase()}">
                          ${s.confidence}
                        </span>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        ${privacy.showVerifiedProjects ? `
          <div class="passport-section">
            <h3 class="passport-section-title">2. Verified Project Artifacts & Capstones</h3>
            <div class="passport-projects-grid">
              ${(student.verifiedProjects || []).map(p => `
                <div class="passport-proj-card">
                  <div class="proj-card-top">
                    <span class="proj-title">📂 ${p.title}</span>
                    <span class="proj-status-verified">✓ ${p.status} (${p.score}%)</span>
                  </div>
                  <div class="proj-tech-stack">
                    ${p.tech.map(t => `<span class="proj-tech-pill">${t}</span>`).join('')}
                  </div>
                  <div class="proj-verifier">Verified by: <strong>${p.verifiedBy}</strong></div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${privacy.showCertificates ? `
          <div class="passport-section">
            <h3 class="passport-section-title">3. Accredited Certifications & Verified Internship Outcomes</h3>
            <div class="passport-cert-intern-grid">
              <div class="certs-list-pane">
                <h4>📜 Professional Certifications</h4>
                ${(student.certifications || []).map(c => `
                  <div class="cert-item-box">
                    <span class="cert-name">${c.name}</span>
                    <span class="cert-issuer">${c.issuer} • ${c.date} (Cryptographically Verified)</span>
                  </div>
                `).join('')}
              </div>

              ${student.internshipOutcome ? `
                <div class="intern-outcome-pane">
                  <h4>🏢 Verified Internship Delta</h4>
                  <div class="intern-outcome-compact">
                    <span class="intern-comp-role">${student.internshipOutcome.company} - ${student.internshipOutcome.role}</span>
                    <div class="deltas-compact-row">
                      ${Object.entries(student.internshipOutcome.growthDelta).map(([sk, delta]) => `
                        <span class="delta-compact-pill">${sk}: <strong>${delta}</strong></span>
                      `).join('')}
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        ` : ''}

        ${privacy.showGrowthTimeline ? `
          <div class="passport-section">
            <h3 class="passport-section-title">4. Longitudinal Skill Growth Timeline</h3>
            ${renderSkillGrowthTimeline(student.skillGrowthHistory)}
          </div>
        ` : ''}

        <div class="passport-doc-footer">
          <div class="qr-code-placeholder">
            <div class="qr-mock-box">QR VERIFIED</div>
            <span>Scan to verify on blockchain registry</span>
          </div>
          <div class="signature-block">
            <div class="digital-seal">🛡️ OFFICIAL SEAL</div>
            <span>National Skill Intelligence Authority</span>
          </div>
        </div>
      </div>

      <div class="dash-card no-print">
        <div class="card-header">
          <div class="card-header-icon-title">
            <span class="card-icon">🔒</span>
            <div>
              <h3 class="card-title">Student Privacy Control Dashboard</h3>
              <p class="card-subtitle">Granular field-level controls over what industry recruiters and public viewers can inspect.</p>
            </div>
          </div>
          <span class="card-tag">Self-Sovereign Data</span>
        </div>

        <div class="privacy-controls-body">
          <div class="visibility-tier-selector">
            <label class="privacy-label">Profile Visibility Mode:</label>
            <div class="visibility-radios">
              <label class="radio-pill ${privacy.profileVisibility === 'Public' ? 'selected' : ''}">
                <input type="radio" name="profileVis" value="Public" ${privacy.profileVisibility === 'Public' ? 'checked' : ''} onchange="window.updatePrivacySetting('profileVisibility', 'Public')" />
                <span>🌐 Public (Anyone with Link)</span>
              </label>
              <label class="radio-pill ${privacy.profileVisibility === 'Industry Only' ? 'selected' : ''}">
                <input type="radio" name="profileVis" value="Industry Only" ${privacy.profileVisibility === 'Industry Only' ? 'checked' : ''} onchange="window.updatePrivacySetting('profileVisibility', 'Industry Only')" />
                <span>🏢 Verified Industry Partners Only</span>
              </label>
              <label class="radio-pill ${privacy.profileVisibility === 'Private' ? 'selected' : ''}">
                <input type="radio" name="profileVis" value="Private" ${privacy.profileVisibility === 'Private' ? 'checked' : ''} onchange="window.updatePrivacySetting('profileVisibility', 'Private')" />
                <span>🔒 Private (Only Me)</span>
              </label>
            </div>
          </div>

          <div class="privacy-toggles-grid">
            <label class="toggle-control-card">
              <input type="checkbox" ${privacy.showAcademicMarks ? 'checked' : ''} onchange="window.updatePrivacySetting('showAcademicMarks', this.checked)" />
              <div class="toggle-text">
                <strong>Display Cumulative CGPA / Academic Marks</strong>
                <span>Allow recruiters to view formal college grades alongside skills.</span>
              </div>
            </label>

            <label class="toggle-control-card">
              <input type="checkbox" ${privacy.showPhoneNumber ? 'checked' : ''} onchange="window.updatePrivacySetting('showPhoneNumber', this.checked)" />
              <div class="toggle-text">
                <strong>Display Verified Phone Number</strong>
                <span>Allow direct outreach from partner HR teams.</span>
              </div>
            </label>

            <label class="toggle-control-card">
              <input type="checkbox" ${privacy.showVerifiedProjects ? 'checked' : ''} onchange="window.updatePrivacySetting('showVerifiedProjects', this.checked)" />
              <div class="toggle-text">
                <strong>Display Verified Project Repositories</strong>
                <span>Show faculty-audited capstone projects on passport.</span>
              </div>
            </label>

            <label class="toggle-control-card">
              <input type="checkbox" ${privacy.showGrowthTimeline ? 'checked' : ''} onchange="window.updatePrivacySetting('showGrowthTimeline', this.checked)" />
              <div class="toggle-text">
                <strong>Display Longitudinal Growth Timeline</strong>
                <span>Show month-by-month verified skill progression history.</span>
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  `;
}