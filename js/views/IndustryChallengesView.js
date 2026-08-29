import { store } from '../state/store.js';

export function renderIndustryChallengesView() {
  const state = store.getState();
  const challenges = state.challenges;

  return `
    <div class="dashboard-page-wrapper">
      <div class="problem-bank-header">
        <div class="bank-header-left">
          <span class="modal-badge-chip">🏆 National Problem Bank</span>
          <h1 class="bank-title">Industry Innovation & Live Challenge Bank</h1>
          <p class="bank-subtitle">
            Solve unsimulated real-world corporate problem statements. Earn cash grants, research co-authorships, and pre-placement interview (PPI) fast-tracks.
          </p>
        </div>
        <div class="bank-header-actions">
          <button class="btn btn-primary btn-glow" onclick="window.openPostChallengeModal()">
            ➕ Post New Enterprise Challenge
          </button>
        </div>
      </div>

      <div class="challenge-filters-bar">
        <div class="filter-group">
          <label>Filter Domain:</label>
          <select class="filter-select" onchange="window.filterChallengesByDomain(this.value)">
            <option value="all">All Domains (CleanTech, FinTech, Cyber, AI, Robotics)</option>
            <option value="CleanTech & IoT AI">CleanTech & IoT AI</option>
            <option value="Cybersecurity & Cloud">Cybersecurity & Cloud</option>
            <option value="FinTech & Distributed Systems">FinTech & Distributed Systems</option>
            <option value="Robotics & Industrial Automation">Robotics & Industrial Automation</option>
            <option value="Healthcare AI & NLP">Healthcare AI & NLP</option>
          </select>
        </div>

        <div class="filter-stats-badge">
          <span>🎯 <strong>${challenges.length}</strong> Active Real-World Challenges</span>
        </div>
      </div>

      <div class="challenges-cards-grid">
        ${challenges.map(chal => `
          <div class="problem-challenge-card">
            <div class="chal-top-bar">
              <div class="chal-branding">
                <span class="chal-logo">${chal.industryLogo || '🏢'}</span>
                <div>
                  <span class="chal-company-name">${chal.industryName}</span>
                  <h3 class="chal-title">${chal.title}</h3>
                </div>
              </div>
              <div class="chal-difficulty-badge ${chal.difficulty.toLowerCase()}">${chal.difficulty}</div>
            </div>

            <p class="chal-description">${chal.description}</p>

            <div class="chal-skills-required">
              <span class="skills-label">Required Verified Skills:</span>
              <div class="skills-tags-row">
                ${chal.requiredSkills.map(sk => `<span class="chal-skill-tag">✓ ${sk}</span>`).join('')}
              </div>
            </div>

            <div class="chal-deliverables-box">
              <span class="deliv-heading">Expected Deliverables:</span>
              <ul>
                ${chal.deliverables.map(d => `<li>• ${d}</li>`).join('')}
              </ul>
            </div>

            <div class="chal-meta-footer">
              <div class="reward-info">
                <span class="reward-label">Reward & Fast-Track:</span>
                <span class="reward-val">${chal.reward}</span>
              </div>
              <div class="chal-sub-count">⏱️ ${chal.duration} | 👥 ${chal.submissionsCount} Teams Competing</div>
            </div>

            <div class="chal-card-actions">
              <button class="btn btn-sm btn-outline" onclick="window.viewChallengeDetails('${chal.id}')">
                Inspect Specification
              </button>
              <button class="btn btn-sm btn-primary btn-glow" onclick="window.submitChallengeSolutionModal('${chal.id}')">
                🚀 Form Team & Submit Solution
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}