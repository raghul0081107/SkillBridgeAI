export class OpportunityMatchingEngine {
  static match(student, opportunity) {
    const studentSkills = student.skillScores || {};
    const reqSkills = opportunity.requiredSkills || [];

    let techScoreWeighted = 0;
    let totalWeight = 0;
    const skillMatches = [];
    const missingSkills = [];
    const weakEvidenceSkills = [];

    for (const req of reqSkills) {
      totalWeight += req.weight;
      const sSkill = studentSkills[req.name];
      const currentScore = sSkill ? sSkill.total : 0;
      const confidence = sSkill ? sSkill.confidence : 'LOW';

      const ratio = Math.min(1.0, currentScore / (req.minScore || 70));
      techScoreWeighted += (ratio * req.weight);

      const isMatch = currentScore >= (req.minScore || 70);
      skillMatches.push({
        name: req.name,
        requiredScore: req.minScore || 70,
        currentScore,
        weight: req.weight,
        isMatch,
        confidence
      });

      if (!isMatch) {
        missingSkills.push({
          name: req.name,
          current: currentScore,
          required: req.minScore || 70,
          gap: (req.minScore || 70) - currentScore
        });
      }

      if (sSkill && (sSkill.confidence === 'LOW' || (sSkill.practical || 0) < 40)) {
        weakEvidenceSkills.push(req.name);
      }
    }

    const techPoints = totalWeight > 0 ? Math.round((techScoreWeighted / totalWeight) * 35) : 20;

    let practicalSum = 0;
    let countedSkills = 0;
    for (const req of reqSkills) {
      const sSkill = studentSkills[req.name];
      if (sSkill) {
        practicalSum += (sSkill.practical || 0);
        countedSkills++;
      }
    }
    const avgPractical = countedSkills > 0 ? practicalSum / countedSkills : 30;
    const practicalPoints = Math.round((avgPractical / 100) * 20);

    const verifiedProjectsCount = (student.verifiedProjects || []).length;
    let projectPoints = 0;
    if (verifiedProjectsCount >= 2) projectPoints = 15;
    else if (verifiedProjectsCount === 1) projectPoints = 10;
    else projectPoints = 4;

    let theorySum = 0;
    let theoryCount = 0;
    for (const req of reqSkills) {
      const sSkill = studentSkills[req.name];
      if (sSkill) {
        theorySum += (sSkill.theory || 0);
        theoryCount++;
      }
    }
    const avgTheory = theoryCount > 0 ? theorySum / theoryCount : 40;
    const assessmentPoints = Math.round((avgTheory / 100) * 10);

    let eligibilityPoints = 10;
    if (opportunity.eligibility && opportunity.eligibility.minCGPA) {
      if ((student.cgpa || 7.5) < opportunity.eligibility.minCGPA) {
        eligibilityPoints = 5;
      }
    }

    let careerInterestPoints = 5;
    if (student.careerGoal && opportunity.careerTrack) {
      if (student.careerGoal.toLowerCase().includes(opportunity.careerTrack.toLowerCase()) ||
          opportunity.careerTrack.toLowerCase().includes(student.careerGoal.toLowerCase())) {
        careerInterestPoints = 10;
      } else {
        careerInterestPoints = 7;
      }
    }

    const totalMatchScore = Math.min(100, techPoints + practicalPoints + projectPoints + assessmentPoints + eligibilityPoints + careerInterestPoints);

    const positiveFactors = [];
    if (techPoints >= 28) positiveFactors.push('Strong core technical alignment across key required stack');
    if (practicalPoints >= 15) positiveFactors.push('High practical coding benchmark in verified challenges');
    if (projectPoints >= 12) positiveFactors.push('Multiple verified capstone repositories in portfolio');
    if (eligibilityPoints === 10) positiveFactors.push('Full academic eligibility criteria satisfied');

    const negativeFactors = [];
    if (missingSkills.length > 0) {
      negativeFactors.push(`Unresolved skill gaps in: ${missingSkills.map(m => m.name).join(', ')}`);
    }
    if (weakEvidenceSkills.length > 0) {
      negativeFactors.push(`Low verification confidence / unverified practical evidence for: ${weakEvidenceSkills.join(', ')}`);
    }

    return {
      opportunityId: opportunity.id,
      opportunityTitle: opportunity.title,
      companyName: opportunity.companyName,
      matchScore: totalMatchScore,
      breakdown: {
        technical: { points: techPoints, max: 35, label: 'Technical Skills' },
        practical: { points: practicalPoints, max: 20, label: 'Practical Experience' },
        projects: { points: projectPoints, max: 15, label: 'Project Evidence' },
        assessment: { points: assessmentPoints, max: 10, label: 'Assessment Score' },
        eligibility: { points: eligibilityPoints, max: 10, label: 'Academic Eligibility' },
        careerInterest: { points: careerInterestPoints, max: 10, label: 'Career Interest Alignment' }
      },
      skillMatches,
      missingSkills,
      weakEvidenceSkills,
      positiveFactors,
      negativeFactors,
      readinessGrade: totalMatchScore >= 80 ? 'High Match' : totalMatchScore >= 65 ? 'Moderate Match' : 'Potential Match with Interventions'
    };
  }
}