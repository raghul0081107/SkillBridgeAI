import { CAREER_PROFILES } from '../state/skillGraphData.js';

export class SkillGapDetectionEngine {
  static analyzeGaps(studentSkillScores, targetCareerGoal, requiredSkillsOverride = null) {
    let requirements = [];

    if (requiredSkillsOverride && Array.isArray(requiredSkillsOverride)) {
      requirements = requiredSkillsOverride;
    } else if (CAREER_PROFILES[targetCareerGoal]) {
      requirements = CAREER_PROFILES[targetCareerGoal].requiredSkills;
    } else {
      requirements = [
        { name: 'Problem Solving & DSA', minScore: 70, weight: 30, critical: true },
        { name: 'Communication', minScore: 75, weight: 20, critical: false }
      ];
    }

    const strongSkills = [];
    const developingSkills = [];
    const criticalGaps = [];

    for (const req of requirements) {
      const studentSkill = studentSkillScores[req.name];
      const currentScore = studentSkill ? studentSkill.total : 0;
      const minScore = req.minScore || 70;
      const gap = Math.max(0, minScore - currentScore);

      const skillItem = {
        name: req.name,
        currentScore,
        requiredScore: minScore,
        gap,
        weight: req.weight || 20,
        critical: req.critical || false,
        confidence: studentSkill ? studentSkill.confidence : 'LOW',
        evidence: studentSkill || { theory: 0, practical: 0, project: 0, mentor: 0, internship: 0, industry: 0 }
      };

      if (currentScore >= minScore) {
        strongSkills.push(skillItem);
      } else if (currentScore >= 50) {
        developingSkills.push(skillItem);
      } else {
        criticalGaps.push(skillItem);
      }
    }

    criticalGaps.sort((a, b) => (b.gap * b.weight) - (a.gap * a.weight));
    developingSkills.sort((a, b) => (b.gap * b.weight) - (a.gap * a.weight));

    return {
      targetCareer: targetCareerGoal,
      strongSkills,
      developingSkills,
      criticalGaps,
      totalGapsCount: developingSkills.length + criticalGaps.length,
      hasCriticalGaps: criticalGaps.length > 0
    };
  }
}