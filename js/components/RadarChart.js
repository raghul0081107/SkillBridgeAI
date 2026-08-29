export function renderRadarChart(skillsData = [], size = 320) {
  const axes = skillsData.length >= 3 ? skillsData : [
    { name: 'Java / Backend', score: 82 },
    { name: 'Practical Coding', score: 85 },
    { name: 'System Design & APIs', score: 72 },
    { name: 'Database / SQL', score: 78 },
    { name: 'Cloud & Docker', score: 40 },
    { name: 'Problem Solving', score: 80 }
  ];

  const totalAxes = axes.length;
  const center = size / 2;
  const radius = (size / 2) - 45;
  const angleStep = (Math.PI * 2) / totalAxes;

  const rings = [0.25, 0.50, 0.75, 1.0];
  const ringPolygons = rings.map(scale => {
    const points = [];
    for (let i = 0; i < totalAxes; i++) {
      const angle = (i * angleStep) - (Math.PI / 2);
      const r = radius * scale;
      const x = center + r * Math.cos(angle);
      const y = center + r * Math.sin(angle);
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `<polygon points="${points.join(' ')}" fill="none" stroke="var(--card-border)" stroke-width="1" stroke-dasharray="${scale === 1 ? 'none' : '3,3'}" />`;
  }).join('\n');

  const axisLines = [];
  const axisLabels = [];

  for (let i = 0; i < totalAxes; i++) {
    const angle = (i * angleStep) - (Math.PI / 2);
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    axisLines.push(`<line x1="${center}" y1="${center}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--card-border)" stroke-width="1" />`);

    const labelRadius = radius + 22;
    const lx = center + labelRadius * Math.cos(angle);
    const ly = center + labelRadius * Math.sin(angle) + 4;
    const textAnchor = Math.abs(Math.cos(angle)) < 0.1 ? 'middle' : Math.cos(angle) > 0 ? 'start' : 'end';

    axisLabels.push(`
      <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${textAnchor}" fill="var(--text-secondary)" font-size="11" font-weight="600" class="radar-label">
        ${axes[i].name} <tspan fill="var(--accent-cyan)">(${axes[i].score}%)</tspan>
      </text>
    `);
  }

  const dataPoints = [];
  const vertexCircles = [];

  for (let i = 0; i < totalAxes; i++) {
    const angle = (i * angleStep) - (Math.PI / 2);
    const normalizedScore = Math.min(100, Math.max(10, axes[i].score)) / 100;
    const r = radius * normalizedScore;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    dataPoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);

    vertexCircles.push(`
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="var(--accent-cyan)" stroke="#fff" stroke-width="1.5" class="radar-vertex" />
    `);
  }

  return `
    <div class="radar-chart-wrapper" style="width: ${size}px; height: ${size}px;">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="radar-svg">
        <defs>
          <linearGradient id="radarAreaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(6, 182, 212, 0.45)" />
            <stop offset="100%" stop-color="rgba(99, 102, 241, 0.25)" />
          </linearGradient>
        </defs>

        ${ringPolygons}
        ${axisLines.join('\n')}
        <polygon points="${dataPoints.join(' ')}" fill="url(#radarAreaGradient)" stroke="var(--accent-cyan)" stroke-width="2.5" stroke-linejoin="round" class="radar-polygon" />
        ${vertexCircles.join('\n')}
        ${axisLabels.join('\n')}
      </svg>
    </div>
  `;
}