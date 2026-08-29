import { MOCK_SKILLS } from '../state/mockData.js';

export class InstitutionTwinEngine {
  static analyzeInstitution(institution, students = []) {
    const instStudents = students.filter(s => s.institutionId === institution.id);
    const pool = instStudents.length > 0 ? instStudents : students;

    const skillAnalytics = [];
    const criticalAlerts = [];
    const collaborationOpportunities = [];

    for (const skill of MOCK_SKILLS) {
      let scoreSum = 0;
      let count = 0;

      for (const student of pool) {
        const studentSkill = student.skillScores[skill.name];
        if (studentSkill) {
          scoreSum += studentSkill.total;
          count++;
        }
      }

      const avgReadiness = count > 0 ? Math.round(scoreSum / count) : 40;
      const industryDemand = skill.industryDemand || 80;
      const gap = Math.max(0, industryDemand - avgReadiness);

      const item = {
        skillId: skill.id,
        skillName: skill.name,
        category: skill.category,
        industryDemand,
        institutionReadiness: avgReadiness,
        gap,
        isCriticalGap: gap >= 35 && industryDemand >= 75,
        status: gap >= 35 ? 'CRITICAL GAP' : gap >= 15 ? 'DEVELOPING' : 'OPTIMAL ALIGNMENT'
      };

      skillAnalytics.push(item);

      if (item.isCriticalGap) {
        criticalAlerts.push({
          skillName: skill.name,
          industryDemand,
          institutionReadiness: avgReadiness,
          gap,
          message: `Industry demand for ${skill.name} is ${industryDemand}%, but institution-wide student readiness is only ${avgReadiness}%.`,
          recommendedActions: [
            `Conduct intensive hands-on workshop on ${skill.name}`,
            `Invite industry guest practitioner for live sprint demo`,
            `Initiate Faculty Development Program (FDP) in ${skill.name}`,
            `Launch co-branded student capstone innovation challenge`
          ]
        });
      }
    }

    skillAnalytics.sort((a, b) => b.gap - a.gap);

    if (criticalAlerts.length > 0) {
      const topGap = criticalAlerts[0];
      collaborationOpportunities.push({
        id: 'collab-1',
        partnerCompany: 'TechCorp Cloud & AI Systems',
        title: `Industry Accelerated ${topGap.skillName} Bootcamp`,
        focusSkill: topGap.skillName,
        gapResolvedEst: '40%',
        recommendedPillars: ['Industry Mentorship Pipeline', 'Faculty Training', 'Live Sandbox Challenges', 'Pre-Placement Hiring Fast-Track'],
        expectedImpact: `Elevates student readiness from ${topGap.institutionReadiness}% to ~78% within 6 weeks.`
      });
    }

    return {
      institution,
      totalAnalyzedStudents: pool.length,
      averageReadiness: institution.averageReadiness || 72,
      placementReadiness: institution.placementReadiness || 80,
      internshipParticipation: institution.internshipParticipation || 65,
      skillAnalytics,
      criticalAlerts,
      collaborationOpportunities,
      departmentBreakdown: [
        { name: 'Computer Science & Eng', readiness: 78, gap: 14, topSkill: 'Java & Algorithms', criticalGap: 'DevOps & Cloud' },
        { name: 'Data Science & AI', readiness: 81, gap: 11, topSkill: 'Python & ML', criticalGap: 'Docker & Production Deploy' },
        { name: 'Information Technology', readiness: 72, gap: 20, topSkill: 'Web Development', criticalGap: 'Cybersecurity' },
        { name: 'Electronics & Comm (ECE)', readiness: 64, gap: 28, topSkill: 'Embedded & C', criticalGap: 'Cloud & Microservices' }
      ]
    };
  }
}