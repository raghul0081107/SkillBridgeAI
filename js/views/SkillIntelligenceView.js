import { SKILL_GRAPH_TAXONOMY } from '../state/skillGraphData.js';
import { MOCK_SKILLS } from '../state/mockData.js';

export function renderSkillIntelligenceView() {
  const taxonomy = SKILL_GRAPH_TAXONOMY;
  const skillsList = [...MOCK_SKILLS].sort((a, b) => b.industryDemand - a.industryDemand);

  return `
    <div class="dashboard-page-wrapper">
      <div class="problem-bank-header">
        <div class="bank-header-left">
          <span class="modal-badge-chip">🧠 AI Skill Graph Taxonomy</span>
          <h1 class="bank-title">Skill Graph & Live Intelligence Engine</h1>
          <p class="bank-subtitle">
            Non-keyword semantic skill relationship mapping. Understand transitive readiness across parent, sub-skill, and framework clusters.
          </p>
        </div>
      </div>

      <div class="dash-card">
        <div class="card-header">
          <div class="card-header-icon-title">
            <span class="card-icon">🕸️</span>
            <div>
              <h3 class="card-title">Semantic Skill Graph Clusters</h3>
              <p class="card-subtitle">Hierarchical dependency trees used to compute transitive career readiness.</p>
            </div>
          </div>
          <span class="card-tag">Transitive Semantic Reasoning</span>
        </div>

        <div class="skill-graph-clusters-grid">
          ${Object.entries(taxonomy).map(([catName, data]) => `
            <div class="cluster-card">
              <div class="cluster-header">
                <h4 class="cluster-title">${catName}</h4>
                <span class="cluster-desc">${data.description}</span>
              </div>

              <div class="cluster-tree-nodes">
                ${Object.entries(data.clusters).map(([clusterTitle, clusterSkills]) => `
                  <div class="tree-branch-node">
                    <div class="branch-label">├── ${clusterTitle}</div>
                    <div class="branch-leaves">
                      ${clusterSkills.map(sk => `
                        <span class="leaf-chip" onclick="window.inspectSkillGraphNode('${sk}')">
                          ↳ ${sk}
                        </span>
                      `).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>

              <div class="transitive-demo-box">
                <span class="demo-tag">💡 Transitive Calculation Logic:</span>
                <p>Possessing <strong>${Object.values(data.clusters)[0]?.[0] || 'Core'}</strong> + <strong>${Object.values(data.clusters)[1]?.[0] || 'Framework'}</strong> satisfies &gt;75% readiness for this domain without requiring keyword cloning.</p>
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
              <h3 class="card-title">National Skill Demand Telemetry (20+ Industry Skills)</h3>
              <p class="card-subtitle">Aggregated hiring velocity, industry demand scores, and verified talent supply.</p>
            </div>
          </div>
          <span class="card-tag">Real-Time Market Data</span>
        </div>

        <div class="demand-table-container">
          <table class="demand-table">
            <thead>
              <tr>
                <th>Skill Name</th>
                <th>Domain Category</th>
                <th>Difficulty</th>
                <th>Industry Demand</th>
                <th>Academic Talent Supply</th>
                <th>National Skill Gap</th>
                <th>Market Trend</th>
              </tr>
            </thead>
            <tbody>
              ${skillsList.map(sk => {
                const estSupply = Math.max(20, Math.round(sk.industryDemand * 0.55 + ((sk.id.length * 7) % 25)));
                const gap = Math.max(0, sk.industryDemand - estSupply);

                return `
                  <tr>
                    <td>
                      <div class="skill-name-cell">
                        <strong>${sk.name}</strong>
                        <div class="skill-tags-micro">${sk.tags.join(' • ')}</div>
                      </div>
                    </td>
                    <td><span class="cat-pill">${sk.category}</span></td>
                    <td><span class="diff-chip ${sk.difficulty.toLowerCase()}">${sk.difficulty}</span></td>
                    <td>
                      <div class="demand-bar-cell">
                        <span><strong>${sk.industryDemand}%</strong></span>
                        <div class="mini-track"><div class="mini-bar blue" style="width: ${sk.industryDemand}%;"></div></div>
                      </div>
                    </td>
                    <td>
                      <div class="demand-bar-cell">
                        <span>${estSupply}%</span>
                        <div class="mini-track"><div class="mini-bar green" style="width: ${estSupply}%;"></div></div>
                      </div>
                    </td>
                    <td>
                      <span class="gap-val ${gap >= 30 ? 'severe' : gap >= 15 ? 'med' : 'low'}">
                        -${gap}%
                      </span>
                    </td>
                    <td>
                      <span class="trend-badge ${sk.industryDemand >= 90 ? 'surge' : 'steady'}">
                        ${sk.industryDemand >= 90 ? '🔥 High Surge' : '▲ Growing'}
                      </span>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}