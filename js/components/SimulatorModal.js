import { store } from '../state/store.js';
import { ReadinessSimulatorEngine } from '../engines/ReadinessSimulatorEngine.js';

export function renderSimulatorModal(opportunityId) {
  const state = store.getState();
  const student = store.getCurrentStudent();
  const opportunity = state.opportunities.find(o => o.id === opportunityId) || state.opportunities[0];

  const initialSim = ReadinessSimulatorEngine.simulate(student, opportunity, []);

  return `
    <div class="modal-overlay" id="simulatorModalOverlay">
      <div class="modal-card simulator-modal-card">
        <div class="modal-header">
          <div class="modal-header-left">
            <span class="modal-badge-chip">🔮 AI Opportunity Readiness Simulator</span>
            <h2 class="modal-title">${opportunity.title}</h2>
            <p class="modal-subtitle">${opportunity.companyName} | ${opportunity.location} | Stipend: <strong>${opportunity.stipend}</strong></p>
          </div>
          <button class="modal-close-btn" onclick="window.closeSimulatorModal()">✕</button>
        </div>

        <div class="simulator-modal-body" id="simulatorBody">
          <div class="simulator-score-banner">
            <div class="sim-score-col">
              <span class="sim-score-label">Current Readiness</span>
              <div class="sim-score-val current" id="simCurrentScore">${initialSim.currentMatchScore}%</div>
            </div>
            
            <div class="sim-arrow-divider">
              <span class="sim-arrow-icon">➔</span>
              <span class="sim-delta-badge" id="simDeltaBadge">+${initialSim.readinessDelta}% Boost</span>
            </div>

            <div class="sim-score-col">
              <span class="sim-score-label">Simulated Predicted Score</span>
              <div class="sim-score-val predicted" id="simPredictedScore">${initialSim.predictedMatchScore}%</div>
            </div>

            <div class="sim-time-col">
              <span class="sim-score-label">Estimated Effort</span>
              <div class="sim-time-val" id="simTimeEst">${initialSim.totalSimulatedHours} Hours (~${initialSim.estimatedWeeks} Wks)</div>
            </div>
          </div>

          <div class="sim-section">
            <h4 class="sim-section-heading">Opportunity Required Skills vs Your Verified Level:</h4>
            <div class="sim-required-skills-grid">
              ${opportunity.requiredSkills.map(req => {
                const sSkill = student.skillScores[req.name];
                const curScore = sSkill ? sSkill.total : 0;
                const isMet = curScore >= req.minScore;

                return `
                  <div class="sim-skill-status-card ${isMet ? 'met' : 'gap'}">
                    <div class="sim-skill-header">
                      <span class="sim-skill-name">${req.name}</span>
                      <span class="sim-skill-badge ${isMet ? 'badge-met' : 'badge-gap'}">
                        ${isMet ? '✓ Verified Ready' : '✗ Skill Gap'}
                      </span>
                    </div>
                    <div class="sim-skill-scores-row">
                      <span>Your Score: <strong>${curScore}%</strong></span>
                      <span>Target: <strong>${req.minScore}%</strong></span>
                    </div>
                    <div class="sim-progress-track">
                      <div class="sim-progress-fill" style="width: ${curScore}%; background: ${isMet ? 'var(--accent-emerald)' : 'var(--accent-rose)'};"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="sim-section">
            <div class="sim-section-header-row">
              <h4 class="sim-section-heading">⚡ "What If You Complete These Targeted Interventions?"</h4>
              <span class="sim-sub-hint">Toggle checkboxes to simulate readiness increase</span>
            </div>

            <div class="sim-interventions-list">
              ${initialSim.simulationOptions.map(opt => `
                <label class="sim-intervention-toggle-card">
                  <input type="checkbox" class="sim-checkbox" value="${opt.id}" onchange="window.updateSimulatorPrediction('${opportunity.id}')" />
                  <div class="sim-toggle-info">
                    <div class="sim-toggle-title-row">
                      <span class="sim-toggle-title">${opt.actionTitle}</span>
                      <span class="sim-boost-chip">+${opt.scoreBoost}% Impact</span>
                    </div>
                    <p class="sim-toggle-desc">Closes ${opt.skillName} gap (${opt.currentScore}% ➔ ${opt.targetScore}%) through guided practical challenges & code reviews.</p>
                    <div class="sim-toggle-meta">
                      <span>⏱️ Est. Time: ${opt.estimatedHours} Hours</span>
                      <span>🎯 Verified Practical Rubric</span>
                    </div>
                  </div>
                </label>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="modal-footer simulator-modal-footer">
          <button class="btn btn-secondary" onclick="window.closeSimulatorModal()">Close Simulator</button>
          <button class="btn btn-primary btn-glow" onclick="window.launchGapClosurePlanFromSimulator('${opportunity.id}')">
            🎯 Commit to 30-Day Gap Closure Plan
          </button>
        </div>
      </div>
    </div>
  `;
}