import { EvidenceVerificationEngine } from './EvidenceVerificationEngine.js';

export class GapClosureVerificationEngine {
  static verifyClosure(previousScore, updatedEvidence, requiredBenchmark = 75) {
    const verifiedResult = EvidenceVerificationEngine.calculateSkillScore(updatedEvidence);
    const newScore = verifiedResult.total;
    const scoreImprovement = newScore - previousScore;
    const remainingGap = Math.max(0, requiredBenchmark - newScore);

    let status = 'UNRESOLVED';
    let statusBadge = 'red';
    let verdictSummary = '';
    let nextAction = '';

    if (newScore >= requiredBenchmark) {
      status = 'FULLY CLOSED';
      statusBadge = 'emerald';
      verdictSummary = `Target benchmark (${requiredBenchmark}%) achieved! Verified score increased from ${previousScore}% to ${newScore}%.`;
      nextAction = 'Verified skill credential committed to Digital Skill Passport. Unlocked advanced tier opportunities.';
    } else if (newScore > previousScore) {
      status = 'PARTIALLY CLOSED';
      statusBadge = 'amber';
      verdictSummary = `Progress verified (+${scoreImprovement}% improvement), but a ${remainingGap}% residual gap remains to meet the ${requiredBenchmark}% industry threshold.`;
      nextAction = 'Recommended: Complete targeted Advanced Sandbox Challenge or 1-on-1 Mentor Evaluation.';
    } else {
      status = 'STAGNANT';
      statusBadge = 'rose';
      verdictSummary = `Reassessment score (${newScore}%) did not demonstrate significant empirical gain over baseline (${previousScore}%).`;
      nextAction = 'Recommended: Reset learning pathway and review core conceptual theory modules.';
    }

    return {
      previousScore,
      newScore,
      scoreImprovement,
      requiredBenchmark,
      remainingGap,
      status,
      statusBadge,
      confidence: verifiedResult.confidence,
      verdictSummary,
      nextAction,
      breakdown: verifiedResult.breakdown
    };
  }
}