export function renderSkillGrowthTimeline(history = []) {
  if (!history || history.length === 0) {
    return `<div class="empty-state-text">No timeline milestones recorded yet.</div>`;
  }

  const itemsHtml = history.map((item, index) => {
    const isLatest = index === history.length - 1;
    let badgeColor = 'var(--accent-cyan)';
    if (item.score >= 80) badgeColor = 'var(--accent-emerald)';
    else if (item.score < 50) badgeColor = 'var(--accent-amber)';

    return `
      <div class="timeline-node-item ${isLatest ? 'latest' : ''}">
        <div class="timeline-marker">
          <div class="timeline-dot" style="border-color: ${badgeColor};"></div>
          ${index < history.length - 1 ? '<div class="timeline-line"></div>' : ''}
        </div>
        <div class="timeline-content-card">
          <div class="timeline-header-row">
            <span class="timeline-date-chip">${item.month}</span>
            <div class="timeline-score-badge" style="background: ${badgeColor}20; color: ${badgeColor}; border: 1px solid ${badgeColor}40;">
              ${item.skill}: <strong>${item.score}%</strong>
            </div>
          </div>
          <p class="timeline-event-desc">${item.event}</p>
        </div>
      </div>
    `;
  }).join('\n');

  return `
    <div class="skill-growth-timeline-wrapper">
      <div class="timeline-nodes-list">
        ${itemsHtml}
      </div>
    </div>
  `;
}