export class RootCauseAnalysisEngine {
  static diagnose(skillName, evidence = {}) {
    const theory = evidence.theory || 0;
    const practical = evidence.practical || 0;
    const project = evidence.project || 0;
    const mentor = evidence.mentor || 0;
    const total = evidence.total || 0;

    const reasons = [];
    let primaryRootCause = '';
    let primaryDeficiency = '';

    if (theory < 50) {
      reasons.push({
        pillar: 'Conceptual Theory',
        score: theory,
        status: 'Weak',
        detail: 'Underlying theoretical fundamentals, syntax, and foundational principles are missing or unverified.'
      });
      primaryDeficiency = primaryDeficiency || 'Theory';
    } else {
      reasons.push({
        pillar: 'Conceptual Theory',
        score: theory,
        status: 'Adequate',
        detail: 'Sound understanding of theoretical concepts and syntax.'
      });
    }

    if (practical < 50) {
      reasons.push({
        pillar: 'Practical Implementation',
        score: practical,
        status: 'Critical Gap',
        detail: 'Low hands-on coding practice, algorithmic debugging, or CLI workflow experience.'
      });
      primaryDeficiency = primaryDeficiency || 'Practical Implementation';
    } else {
      reasons.push({
        pillar: 'Practical Implementation',
        score: practical,
        status: 'Adequate',
        detail: 'Demonstrates active coding and problem-solving capability.'
      });
    }

    if (project < 50) {
      reasons.push({
        pillar: 'Real-World Project Application',
        score: project,
        status: 'Missing Evidence',
        detail: 'No verified standalone or team capstone projects applying this skill to full production workflows.'
      });
      primaryDeficiency = primaryDeficiency || 'Real-World Projects';
    } else {
      reasons.push({
        pillar: 'Real-World Project Application',
        score: project,
        status: 'Adequate',
        detail: 'Verified project portfolio exists demonstrating end-to-end integration.'
      });
    }

    if (mentor < 40) {
      reasons.push({
        pillar: 'Mentor / Industry Review',
        score: mentor,
        status: 'Unvalidated',
        detail: 'Code quality, architecture, and standards have not been reviewed by an accredited academician or industry mentor.'
      });
    }

    if (theory >= 65 && practical < 50 && project < 40) {
      primaryRootCause = 'Strong textbook understanding, but severely lacking hands-on practical coding and production application.';
    } else if (theory < 50 && practical < 50) {
      primaryRootCause = 'Foundational concept deficiency accompanied by zero practical lab implementation.';
    } else if (practical >= 60 && project < 40) {
      primaryRootCause = 'Able to write isolated code snippets, but has not integrated this skill into a verified end-to-end repository.';
    } else if (project >= 60 && mentor < 40) {
      primaryRootCause = 'Has built projects, but lacks structured mentor evaluation, code review, and performance verification.';
    } else {
      primaryRootCause = 'Skill score requires verified multi-source evidence elevation to satisfy industry hiring criteria.';
    }

    return {
      skillName,
      totalScore: total,
      primaryDeficiency: primaryDeficiency || 'Multi-source Evidence',
      primaryRootCause,
      reasons,
      pillars: [
        { name: 'Theory Knowledge', score: theory, benchmark: 75, pct: theory },
        { name: 'Practical Coding', score: practical, benchmark: 75, pct: practical },
        { name: 'Project Application', score: project, benchmark: 70, pct: project },
        { name: 'Mentor Review', score: mentor, benchmark: 65, pct: mentor }
      ]
    };
  }
}