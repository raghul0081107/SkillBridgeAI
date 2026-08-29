import { SKILL_GRAPH_TAXONOMY, CAREER_PROFILES } from '../state/skillGraphData.js';

export class SkillGraphEngine {
  static getRelatedSkills(skillName) {
    for (const [categoryName, data] of Object.entries(SKILL_GRAPH_TAXONOMY)) {
      if (data.relatedSkills && data.relatedSkills[skillName]) {
        return {
          category: categoryName,
          related: data.relatedSkills[skillName],
          clusters: data.clusters
        };
      }
    }

    return {
      category: 'General Technical',
      related: ['Problem Solving & DSA', 'Communication'],
      clusters: {}
    };
  }

  static calculateTransitiveReadiness(studentSkillScores, targetCategoryOrCareer) {
    const career = CAREER_PROFILES[targetCategoryOrCareer];
    if (career) {
      let totalWeight = 0;
      let weightedSum = 0;
      const breakdown = [];

      for (const req of career.requiredSkills) {
        const studentSkill = studentSkillScores[req.name];
        const currentScore = studentSkill ? studentSkill.total : 0;
        const confidence = studentSkill ? studentSkill.confidence : 'NONE';
        const isMet = currentScore >= req.minScore;

        weightedSum += (currentScore * req.weight);
        totalWeight += req.weight;

        breakdown.push({
          skillName: req.name,
          weight: req.weight,
          minScore: req.minScore,
          currentScore,
          confidence,
          isMet,
          critical: req.critical
        });
      }

      const overallReadiness = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;

      return {
        careerTitle: career.title,
        overallReadiness,
        breakdown,
        recommendedInterventions: career.recommendedInterventions
      };
    }

    const scores = Object.values(studentSkillScores).map(s => s.total || 0);
    const avg = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

    return {
      careerTitle: targetCategoryOrCareer || 'General Readiness',
      overallReadiness: avg,
      breakdown: [],
      recommendedInterventions: ['Core Skills Assessment & Practical Sandbox']
    };
  }
}