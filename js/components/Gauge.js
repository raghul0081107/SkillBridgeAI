export function renderReadinessGauge(score = 72, size = 180, label = 'Career Readiness') {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let colorGradientId = 'gaugeGradientGood';
  let tierLabel = 'Developing';
  let tierColor = 'var(--accent-amber)';

  if (score >= 80) {
    colorGradientId = 'gaugeGradientHigh';
    tierLabel = 'Verified Career Ready';
    tierColor = 'var(--accent-emerald)';
  } else if (score >= 65) {
    colorGradientId = 'gaugeGradientGood';
    tierLabel = 'Industry Competitive';
    tierColor = 'var(--accent-cyan)';
  } else {
    colorGradientId = 'gaugeGradientLow';
    tierLabel = 'Intervention Required';
    tierColor = 'var(--accent-rose)';
  }

  return `
    <div class="readiness-gauge-container" style="width: ${size}px; height: ${size}px;">
      <svg class="readiness-gauge-svg" width="${size}" height="${size}" viewBox="0 0 180 180">
        <defs>
          <linearGradient id="gaugeGradientHigh" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#10b981" />
            <stop offset="100%" stop-color="#06b6d4" />
          </linearGradient>
          <linearGradient id="gaugeGradientGood" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#06b6d4" />
            <stop offset="100%" stop-color="#6366f1" />
          </linearGradient>
          <linearGradient id="gaugeGradientLow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f59e0b" />
            <stop offset="100%" stop-color="#ef4444" />
          </linearGradient>
          <filter id="gaugeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <!-- Background Track -->
        <circle
          class="gauge-bg-circle"
          cx="90"
          cy="90"
          r="${radius}"
          stroke="var(--card-border)"
          stroke-width="12"
          fill="transparent"
        />

        <!-- Progress Arc -->
        <circle
          class="gauge-progress-circle"
          cx="90"
          cy="90"
          r="${radius}"
          stroke="url(#${colorGradientId})"
          stroke-width="12"
          stroke-linecap="round"
          fill="transparent"
          stroke-dasharray="${circumference}"
          stroke-dashoffset="${strokeDashoffset}"
          transform="rotate(-90 90 90)"
          filter="url(#gaugeGlow)"
        />
      </svg>

      <div class="gauge-center-content">
        <div class="gauge-score-value">${score}<span class="gauge-score-pct">%</span></div>
        <div class="gauge-tier-badge" style="color: ${tierColor}; border-color: ${tierColor}40; background: ${tierColor}15;">
          ${tierLabel}
        </div>
        <div class="gauge-sub-label">${label}</div>
      </div>
    </div>
  `;
}