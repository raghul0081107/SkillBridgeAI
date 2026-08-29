import { DEMO_PERSONAS, MOCK_SKILLS } from '../state/mockData.js';
import { store } from '../state/store.js';

export function renderLandingPageView() {
  const topDemandSkills = MOCK_SKILLS.slice(0, 8);

  return `
    <div class="landing-page-container">
      <div class="national-tag-banner">
        <span class="flag-icon">🇮🇳</span>
        <span>National Academia–Industry Skill Intelligence & Collaboration Platform</span>
        <span class="gov-secure-badge">🛡️ Government Innovation Prototype</span>
      </div>

      <section class="hero-section">
        <div class="hero-content">
          <div class="hero-badge">
            <span class="pulse-dot"></span>
            <span>Next-Generation Closed-Loop Skill Gap Closure Engine</span>
          </div>

          <h1 class="hero-title">
            From <span class="gradient-text">Skill Gap</span> to <br />
            <span class="gradient-text-accent">Verified Career Readiness</span>
          </h1>

          <p class="hero-subtitle">
            Most platforms help students <em>find</em> opportunities. <strong>SkillBridge AI</strong> helps students <em>become ready</em> for opportunities. 
            Continuously measuring empirical skills, diagnosing why gaps exist, recommending adaptive interventions, and closing skill gaps with verified proof.
          </p>

          <div class="hero-cta-group">
            <button class="btn btn-primary btn-lg btn-glow" onclick="window.switchRole('student')">
              🚀 Explore Your Career Readiness
            </button>
            <button class="btn btn-secondary btn-lg" onclick="window.switchRole('institution')">
              📊 Explore Industry Intelligence
            </button>
          </div>

          <div class="quick-persona-section">
            <span class="persona-label">⚡ 1-Click Interactive Persona Switcher:</span>
            <div class="persona-buttons-grid">
              ${DEMO_PERSONAS.map(p => `
                <button class="persona-switch-btn ${store.getState().currentPersona.id === p.id ? 'active' : ''}" onclick="window.switchPersona('${p.id}')">
                  <span class="persona-btn-avatar">${p.avatar}</span>
                  <div class="persona-btn-text">
                    <span class="persona-btn-name">${p.name}</span>
                    <span class="persona-btn-role">${p.role.toUpperCase()}</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <div class="live-ticker-container">
        <div class="ticker-label">
          <span class="ticker-icon">📈</span>
          <span>LIVE INDUSTRY DEMAND:</span>
        </div>
        <div class="ticker-track">
          <div class="ticker-content">
            ${topDemandSkills.map(s => `
              <div class="ticker-item">
                <span class="ticker-skill-name">${s.name}</span>
                <span class="ticker-demand-badge">${s.industryDemand}% Demand</span>
                <span class="ticker-trend-up">▲ Surge</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <section class="closed-loop-section">
        <div class="section-header text-center">
          <span class="section-badge">CORE INNOVATION</span>
          <h2 class="section-title">The Closed-Loop Skill Gap Closure Engine</h2>
          <p class="section-subtitle">A continuous, verified intelligence cycle that transforms academic curriculum into verifiable industry readiness.</p>
        </div>

        <div class="closed-loop-flow-grid">
          <div class="flow-step-card" data-step="1">
            <div class="flow-step-num">01</div>
            <div class="flow-icon">🏢</div>
            <h3 class="flow-step-title">Industry Requirements</h3>
            <p class="flow-step-desc">Live telemetry from enterprise postings, hiring criteria, and problem bank statements.</p>
          </div>

          <div class="flow-step-arrow">➔</div>

          <div class="flow-step-card" data-step="2">
            <div class="flow-step-num">02</div>
            <div class="flow-icon">🔬</div>
            <h3 class="flow-step-title">Evidence-Based Verification</h3>
            <p class="flow-step-desc">Multi-source verification: Theory 20%, Practical 25%, Projects 20%, Mentor 15%, Internship 10%, Industry 10%.</p>
          </div>

          <div class="flow-step-arrow">➔</div>

          <div class="flow-step-card" data-step="3">
            <div class="flow-step-num">03</div>
            <div class="flow-icon">🔍</div>
            <h3 class="flow-step-title">Root Cause Diagnosis</h3>
            <p class="flow-step-desc">Explains WHY the gap exists: Weak Theory vs Low Practical Practice vs No Real-World Projects.</p>
          </div>

          <div class="flow-step-arrow">➔</div>

          <div class="flow-step-card" data-step="4">
            <div class="flow-step-num">04</div>
            <div class="flow-icon">🎯</div>
            <h3 class="flow-step-title">Adaptive Intervention</h3>
            <p class="flow-step-desc">Tailored recommendation: Practical Sandbox, Live Capstone, FDP, or 1-on-1 Mentor Review.</p>
          </div>

          <div class="flow-step-arrow">➔</div>

          <div class="flow-step-card" data-step="5">
            <div class="flow-step-num">05</div>
            <div class="flow-icon">📊</div>
            <h3 class="flow-step-title">Reassess & Confirm Closure</h3>
            <p class="flow-step-desc">Empirical reassessment checks whether gap is Fully Closed or Partially Closed before committing to passport.</p>
          </div>

          <div class="flow-step-arrow">➔</div>

          <div class="flow-step-card highlight-card" data-step="6">
            <div class="flow-step-num">06</div>
            <div class="flow-icon">🛡️</div>
            <h3 class="flow-step-title">Dynamic Skill Passport</h3>
            <p class="flow-step-desc">Tamper-evident verified digital passport unlocking explainable opportunity & challenge matching.</p>
          </div>
        </div>
      </section>

      <section class="pillars-section">
        <div class="section-header text-center">
          <span class="section-badge">4-WAY COLLABORATION</span>
          <h2 class="section-title">Built for the Complete Academic & Industry Ecosystem</h2>
        </div>

        <div class="pillars-cards-grid">
          <div class="pillar-card">
            <div class="pillar-icon">👨‍🎓</div>
            <h3 class="pillar-title">For Students</h3>
            <ul class="pillar-features-list">
              <li>✓ Dynamic Digital Skill Passport with multi-evidence scores</li>
              <li>✓ Opportunity Readiness Simulator ("What-If I improve Spring Boot?")</li>
              <li>✓ 30-Day Personalized Gap Closure Action Plans</li>
              <li>✓ Internship Learning Outcome Tracker (Before vs After Delta)</li>
              <li>✓ Real-world Problem Bank Challenges with grants & PPIs</li>
            </ul>
            <button class="btn btn-sm btn-outline" onclick="window.switchRole('student')">Launch Student Portal ➔</button>
          </div>

          <div class="pillar-card">
            <div class="pillar-icon">🏢</div>
            <h3 class="pillar-title">For Industry & Recruiters</h3>
            <ul class="pillar-features-list">
              <li>✓ Explainable candidate matching with transparent score math</li>
              <li>✓ Multi-source evidence audit (Code test, projects, mentor reviews)</li>
              <li>✓ Post real-world problems to the Problem Bank</li>
              <li>✓ Connect with top research faculty for consultancy</li>
              <li>✓ Direct talent pipeline from verified institution twins</li>
            </ul>
            <button class="btn btn-sm btn-outline" onclick="window.switchRole('industry')">Launch Recruiter Portal ➔</button>
          </div>

          <div class="pillar-card">
            <div class="pillar-icon">👨‍🏫</div>
            <h3 class="pillar-title">For Academicians & Faculty</h3>
            <ul class="pillar-features-list">
              <li>✓ Faculty Expertise Profile (Research, Consultancy, Patents)</li>
              <li>✓ AI Matching with live industry problem statements</li>
              <li>✓ Faculty Development Programs (FDP) & Industrial Sabbaticals</li>
              <li>✓ Mentor interdisciplinary student challenge teams</li>
              <li>✓ Class-wide skill deficiency diagnostics</li>
            </ul>
            <button class="btn btn-sm btn-outline" onclick="window.switchRole('faculty')">Launch Faculty Portal ➔</button>
          </div>

          <div class="pillar-card">
            <div class="pillar-icon">🏛️</div>
            <h3 class="pillar-title">For Institutions & Deans</h3>
            <ul class="pillar-features-list">
              <li>✓ Institution Skill Twin vs live industry demand heatmap</li>
              <li>✓ Automated critical gap alerts (e.g. 60% Cloud Gap)</li>
              <li>✓ AI-suggested MoUs, Bootcamps, and curriculum updates</li>
              <li>✓ Department & batch-wise placement readiness metrics</li>
              <li>✓ Longitudinal gap closure verification tracking</li>
            </ul>
            <button class="btn btn-sm btn-outline" onclick="window.switchRole('institution')">Launch Institution Portal ➔</button>
          </div>
        </div>
      </section>
    </div>
  `;
}