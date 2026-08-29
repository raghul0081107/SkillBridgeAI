export class FacultyMatchingEngine {
  static matchProblem(problemStatement, facultyList = []) {
    const requiredSkills = (problemStatement.requiredSkills || []).map(s => s.toLowerCase());
    const problemDomain = (problemStatement.domain || '').toLowerCase();
    const problemDesc = (problemStatement.description || '').toLowerCase();

    const matches = facultyList.map(faculty => {
      let skillMatchScore = 0;
      let matchedSkills = [];

      for (const exp of faculty.expertise || []) {
        const expLower = exp.toLowerCase();
        if (requiredSkills.some(req => expLower.includes(req) || req.includes(expLower))) {
          skillMatchScore += 15;
          matchedSkills.push(exp);
        }
      }
      skillMatchScore = Math.min(45, skillMatchScore);

      let researchScore = 0;
      for (const res of faculty.researchAreas || []) {
        const resLower = res.toLowerCase();
        if (problemDomain.split(' ').some(word => word.length > 3 && resLower.includes(word)) ||
            problemDesc.split(' ').some(word => word.length > 4 && resLower.includes(word))) {
          researchScore += 15;
        }
      }
      researchScore = Math.min(25, researchScore);

      let trackRecordScore = Math.min(20, (faculty.consultancyCount || 0) * 2 + (faculty.patentsCount || 0) * 3 + Math.min(6, (faculty.industryExperienceYears || 0)));

      let availabilityScore = (faculty.availableFor && faculty.availableFor.length >= 3) ? 10 : 6;

      const totalScore = Math.min(98, skillMatchScore + researchScore + trackRecordScore + availabilityScore);

      const reasons = [];
      if (matchedSkills.length > 0) {
        reasons.push(`Direct alignment in core technical domains: ${matchedSkills.join(', ')}`);
      }
      if (researchScore > 0) {
        reasons.push(`Active published research in "${faculty.researchAreas[0]}" matching the challenge domain`);
      }
      if (faculty.consultancyCount > 0) {
        reasons.push(`Extensive industry consulting portfolio (${faculty.consultancyCount} completed consultancies, ${faculty.patentsCount || 0} patents)`);
      }

      return {
        faculty,
        matchScore: totalScore,
        matchedSkills,
        reasons,
        breakdown: {
          expertiseMatch: { score: skillMatchScore, max: 45 },
          researchAlignment: { score: researchScore, max: 25 },
          industryTrackRecord: { score: trackRecordScore, max: 20 },
          collaborationReadiness: { score: availabilityScore, max: 10 }
        }
      };
    });

    matches.sort((a, b) => b.matchScore - a.matchScore);
    return matches;
  }
}