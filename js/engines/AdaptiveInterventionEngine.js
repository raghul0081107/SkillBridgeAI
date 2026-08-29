export class AdaptiveInterventionEngine {
  static INTERVENTION_TYPES = {
    COURSE: {
      type: 'Course / Conceptual Lab',
      icon: 'book-open',
      badgeColor: 'blue',
      timeframe: '1-2 Weeks'
    },
    CODING_CHALLENGE: {
      type: 'Practical Coding Sandbox',
      icon: 'terminal',
      badgeColor: 'indigo',
      timeframe: '3-5 Days'
    },
    LIVE_PROJECT: {
      type: 'Guided Live Capstone Project',
      icon: 'folder-git-2',
      badgeColor: 'emerald',
      timeframe: '2-3 Weeks'
    },
    MENTORSHIP: {
      type: 'Industry Mentor Review & Evaluation',
      icon: 'user-check',
      badgeColor: 'purple',
      timeframe: '1 Week'
    },
    WORKSHOP: {
      type: 'Hands-On Intensive Workshop',
      icon: 'sparkles',
      badgeColor: 'amber',
      timeframe: '2-3 Days'
    },
    INDUSTRY_CHALLENGE: {
      type: 'Problem Bank Innovation Challenge',
      icon: 'trophy',
      badgeColor: 'cyan',
      timeframe: '4 Weeks'
    }
  };

  static recommend(skillName, diagnosis) {
    const { pillars } = diagnosis;
    const theory = pillars.find(p => p.name === 'Theory Knowledge')?.score || 0;
    const practical = pillars.find(p => p.name === 'Practical Coding')?.score || 0;
    const project = pillars.find(p => p.name === 'Project Application')?.score || 0;
    const mentor = pillars.find(p => p.name === 'Mentor Review')?.score || 0;

    let selected = this.INTERVENTION_TYPES.COURSE;
    let title = '';
    let reason = '';
    let actionSteps = [];

    if (theory < 50) {
      selected = this.INTERVENTION_TYPES.COURSE;
      title = `${skillName} Core Concepts & Syntax Masterclass`;
      reason = `Recommended because theoretical comprehension is at ${theory}%. Solidify foundational logic prior to taking high-stakes coding assessments.`;
      actionSteps = [
        `Complete self-paced interactive modules on ${skillName} architecture`,
        `Pass the 20-question conceptual diagnostic check (target >= 80%)`,
        `Review standard error patterns and anti-patterns`
      ];
    } else if (practical < 50) {
      selected = this.INTERVENTION_TYPES.CODING_CHALLENGE;
      title = `${skillName} Hands-On Coding & Sandbox Challenge`;
      reason = `Recommended because theory is strong (${theory}%), but practical implementation is only ${practical}%. Building muscle memory through interactive tests is most effective.`;
      actionSteps = [
        `Solve 5 real-world coding problems with automated test case validation`,
        `Optimize space and time complexity for standard scenarios`,
        `Submit solution to trigger automated continuous reassessment`
      ];
    } else if (project < 50) {
      selected = this.INTERVENTION_TYPES.LIVE_PROJECT;
      title = `${skillName} Production-Grade Capstone Implementation`;
      reason = `Recommended because practical coding is verified (${practical}%), but lacks tangible project proof (${project}%). Recruiters require complete multi-file repository evidence.`;
      actionSteps = [
        `Architect and build a full-stack module integrating ${skillName}`,
        `Write comprehensive unit and integration test coverage`,
        `Publish clean documentation and commit history on GitHub`
      ];
    } else if (mentor < 50) {
      selected = this.INTERVENTION_TYPES.MENTORSHIP;
      title = `1-on-1 Industry Mentor Code Review for ${skillName}`;
      reason = `Recommended because project implementation is sound (${project}%), but industry review is unverified (${mentor}%). Expert feedback validates enterprise compliance.`;
      actionSteps = [
        `Submit your project repository for formal rubric inspection`,
        `Conduct a 30-minute architectural walkthrough with an industry engineer`,
        `Implement suggested refactorings to secure verified endorsement badge`
      ];
    } else {
      selected = this.INTERVENTION_TYPES.INDUSTRY_CHALLENGE;
      title = `Live Problem Bank Challenge: ${skillName} in Industry`;
      reason = `Recommended because you have high proficiency across all standard pillars. Co-innovate on real company problem statements to unlock premier recruitment fast-tracks.`;
      actionSteps = [
        `Form or join a multi-disciplinary student team`,
        `Collaborate under faculty guidance to build the industry deliverable`,
        `Present solution directly to corporate engineering leadership`
      ];
    }

    return {
      skillName,
      intervention: selected.type,
      icon: selected.icon,
      badgeColor: selected.badgeColor,
      timeframe: selected.timeframe,
      title,
      reason,
      actionSteps
    };
  }
}