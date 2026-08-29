export class EvidenceVerificationEngine {
  static WEIGHTS = {
    theory: 0.20,
    practical: 0.25,
    project: 0.20,
    mentor: 0.15,
    internship: 0.10,
    industry: 0.10
  };

  static calculateSkillScore(evidence = {}) {
    const theory = Number(evidence.theory || 0);
    const practical = Number(evidence.practical || 0);
    const project = Number(evidence.project || 0);
    const mentor = Number(evidence.mentor || 0);
    const internship = Number(evidence.internship || 0);
    const industry = Number(evidence.industry || 0);

    const total = Math.round(
      (theory * this.WEIGHTS.theory) +
      (practical * this.WEIGHTS.practical) +
      (project * this.WEIGHTS.project) +
      (mentor * this.WEIGHTS.mentor) +
      (internship * this.WEIGHTS.internship) +
      (industry * this.WEIGHTS.industry)
    );

    let verifiedPillars = 0;
    if (theory > 0) verifiedPillars++;
    if (practical > 0) verifiedPillars++;
    if (project > 0) verifiedPillars++;
    if (mentor > 0) verifiedPillars++;
    if (internship > 0) verifiedPillars++;
    if (industry > 0) verifiedPillars++;

    let confidence = 'LOW';
    if (verifiedPillars >= 4) {
      confidence = 'HIGH';
    } else if (verifiedPillars >= 2) {
      confidence = 'MEDIUM';
    }

    return {
      total,
      confidence,
      verifiedPillars,
      breakdown: {
        theory: { score: theory, weight: '20%', contribution: Math.round(theory * this.WEIGHTS.theory) },
        practical: { score: practical, weight: '25%', contribution: Math.round(practical * this.WEIGHTS.practical) },
        project: { score: project, weight: '20%', contribution: Math.round(project * this.WEIGHTS.project) },
        mentor: { score: mentor, weight: '15%', contribution: Math.round(mentor * this.WEIGHTS.mentor) },
        internship: { score: internship, weight: '10%', contribution: Math.round(internship * this.WEIGHTS.internship) },
        industry: { score: industry, weight: '10%', contribution: Math.round(industry * this.WEIGHTS.industry) }
      }
    };
  }

  static getVerificationBadge(evidence = {}) {
    if (evidence.industry > 0) return { label: 'Industry Verified', color: 'emerald', icon: 'shield-check' };
    if (evidence.project > 0 && evidence.mentor > 0) return { label: 'Project & Mentor Verified', color: 'cyan', icon: 'award' };
    if (evidence.practical > 0) return { label: 'Practical Challenge Verified', color: 'indigo', icon: 'terminal' };
    if (evidence.theory > 0) return { label: 'Assessment Verified', color: 'amber', icon: 'file-check' };
    return { label: 'Self-Declared Skill', color: 'slate', icon: 'user' };
  }
}