export function renderDepartmentSkillHeatmap(departments = [], skills = []) {
  const defaultSkills = skills.length > 0 ? skills.slice(0, 7) : [
    { name: 'Java & Backend' },
    { name: 'Python & AI' },
    { name: 'Cloud Computing' },
    { name: 'Docker & DevOps' },
    { name: 'Cybersecurity' },
    { name: 'Data Analytics' },
    { name: 'DSA & Logic' }
  ];

  const defaultDepts = departments.length > 0 ? departments : [
    { name: 'Computer Science (CSE)', scores: [82, 79, 32, 28, 48, 70, 85] },
    { name: 'Data Science & AI', scores: [65, 88, 30, 35, 42, 85, 78] },
    { name: 'Information Tech (IT)', scores: [76, 70, 38, 30, 52, 66, 74] },
    { name: 'Electronics & Comm (ECE)', scores: [58, 62, 24, 20, 35, 54, 70] },
    { name: 'Software Systems (MCA)', scores: [80, 72, 29, 25, 40, 68, 76] }
  ];

  const headerCols = defaultSkills.map(s => `<th class="heatmap-th">${s.name}</th>`).join('');

  const rows = defaultDepts.map(dept => {
    const cells = defaultSkills.map((s, idx) => {
      const score = dept.scores[idx] || 50;
      let bg = 'rgba(239, 68, 68, 0.25)';
      let textColor = '#f87171';
      let statusLabel = 'Critical Gap';

      if (score >= 75) {
        bg = 'rgba(16, 185, 129, 0.25)';
        textColor = '#34d399';
        statusLabel = 'Industry Ready';
      } else if (score >= 50) {
        bg = 'rgba(245, 158, 11, 0.25)';
        textColor = '#fbbf24';
        statusLabel = 'Developing';
      }

      return `
        <td class="heatmap-td" style="background: ${bg}; color: ${textColor};" title="${dept.name} - ${s.name}: ${score}% (${statusLabel})">
          <div class="heatmap-cell-content">
            <span class="heatmap-cell-score">${score}%</span>
            <span class="heatmap-cell-status">${statusLabel}</span>
          </div>
        </td>
      `;
    }).join('');

    return `
      <tr>
        <td class="heatmap-dept-name">${dept.name}</td>
        ${cells}
      </tr>
    `;
  }).join('');

  return `
    <div class="heatmap-table-container">
      <table class="skill-heatmap-table">
        <thead>
          <tr>
            <th class="heatmap-th heatmap-th-dept">Department</th>
            ${headerCols}
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
      <div class="heatmap-legend">
        <span class="legend-item"><span class="legend-box" style="background: rgba(16, 185, 129, 0.4); border: 1px solid #10b981;"></span> Verified Ready (&ge;75%)</span>
        <span class="legend-item"><span class="legend-box" style="background: rgba(245, 158, 11, 0.4); border: 1px solid #f59e0b;"></span> Developing (50-74%)</span>
        <span class="legend-item"><span class="legend-box" style="background: rgba(239, 68, 68, 0.4); border: 1px solid #ef4444;"></span> Critical Gap (&lt;50%)</span>
      </div>
    </div>
  `;
}