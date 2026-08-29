import { OpportunityMatchingEngine } from './OpportunityMatchingEngine.js';

export class ReadinessSimulatorEngine {
  static simulate(student, opportunity, simulatedCompletedStepIds = []) {
    const currentMatch = OpportunityMatchingEngine.match(student, opportunity);
    const missingSkills = currentMatch.missingSkills;

    const simulationOptions = missingSkills.map((missing, idx) => {
      const stepId = `sim-step-${missing.name.toLowerCase().replace(/\s+/g, '-')}`;
      const isSelected = simulatedCompletedStepIds.includes(stepId);
      
      const scoreBoost = Math.min(25, Math.round((missing.gap / 100) * 28) + 6);
      const estHours = Math.round((missing.gap / 100) * 16) + 4;

      return {
        id: stepId,
        skillName: missing.name,
        actionTitle: `Complete ${missing.name} Accelerated Mastery & Practical Sandbox`,
        targetScore: missing.required,
        currentScore: missing.current,
        scoreBoost,
        estimatedHours: estHours,
        isSelected
      };
    });

    const simulatedStudent = JSON.parse(JSON.stringify(student));
    let totalSimulatedHours = 0;

    for (const opt of simulationOptions) {
      if (opt.isSelected) {
        simulatedStudent.skillScores[opt.skillName] = {
          theory: Math.max(85, opt.targetScore + 5),
          practical: Math.max(80, opt.targetScore),
          project: Math.max(75, opt.targetScore - 5),
          mentor: 75,
          internship: simulatedStudent.skillScores[opt.skillName]?.internship || 30,
          industry: simulatedStudent.skillScores[opt.skillName]?.industry || 30,
          total: Math.max(82, opt.targetScore),
          confidence: 'HIGH'
        };
        totalSimulatedHours += opt.estimatedHours;
      }
    }

    const predictedMatch = OpportunityMatchingEngine.match(simulatedStudent, opportunity);
    const readinessDelta = predictedMatch.matchScore - currentMatch.matchScore;

    return {
      opportunity,
      currentMatchScore: currentMatch.matchScore,
      predictedMatchScore: predictedMatch.matchScore,
      readinessDelta,
      currentBreakdown: currentMatch.breakdown,
      predictedBreakdown: predictedMatch.breakdown,
      simulationOptions,
      totalSimulatedHours,
      estimatedWeeks: Math.ceil(totalSimulatedHours / 10),
      isTargetAchieved: predictedMatch.matchScore >= 85
    };
  }
}