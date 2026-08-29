import { MOCK_STUDENTS, MOCK_INDUSTRIES, MOCK_FACULTY, MOCK_INSTITUTIONS, MOCK_SKILLS, MOCK_OPPORTUNITIES, MOCK_CHALLENGES, DEMO_PERSONAS } from './mockData.js';
import { SKILL_GRAPH_TAXONOMY, CAREER_PROFILES } from './skillGraphData.js';

const STORAGE_KEY = 'SKILLBRIDGE_AI_STATE_V2';

class Store {
  constructor() {
    this.listeners = new Set();
    this.state = this.loadInitialState();
  }

  loadInitialState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        parsed.students = MOCK_STUDENTS;
        const personaMatch = DEMO_PERSONAS.find(p => p.id === parsed.currentPersona?.id);
        parsed.currentPersona = personaMatch || DEMO_PERSONAS[0];
        if (!parsed.activeStudentId) {
          parsed.activeStudentId = parsed.currentPersona.studentId || 'stu-1';
        }
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to load saved state from localStorage:', e);
    }

    return {
      currentPersona: DEMO_PERSONAS[0],
      currentRole: 'student',
      activeStudentId: 'stu-1',
      currentView: 'landing',
      activeOpportunityModal: null,
      activeAssessmentModal: null,
      activeSimulatorModal: null,
      students: MOCK_STUDENTS,
      industries: MOCK_INDUSTRIES,
      faculty: MOCK_FACULTY,
      institutions: MOCK_INSTITUTIONS,
      skills: MOCK_SKILLS,
      opportunities: MOCK_OPPORTUNITIES,
      challenges: MOCK_CHALLENGES,
      notifications: [
        {
          id: 'notif-1',
          type: 'alert',
          title: 'Critical Skill Gap Alert (Cloud Computing)',
          message: 'Industry demand for Cloud Computing is 85%, while institution readiness is at 28%. Recommended: Launch Cloud Bootcamp.',
          time: '10 mins ago',
          read: false
        },
        {
          id: 'notif-2',
          type: 'success',
          title: 'Skill Gap Closed: Java Multithreading',
          message: 'Aarav Sharma completed the high-concurrency coding challenge. Java score updated to 82% (High Confidence).',
          time: '1 hour ago',
          read: false
        },
        {
          id: 'notif-3',
          type: 'info',
          title: 'New Industry Challenge Posted',
          message: 'Solaris Smart Grid posted "Predictive Maintenance Anomaly Engine" with ₹1,00,000 grant.',
          time: '3 hours ago',
          read: true
        }
      ],
      theme: 'dark'
    };
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error('Failed to save state to localStorage:', e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  getState() {
    return this.state;
  }

  setTheme(theme) {
    this.state.theme = theme;
    this.saveState();
  }

  setView(view) {
    this.state.currentView = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.saveState();
  }

  setPersona(personaId) {
    const persona = DEMO_PERSONAS.find(p => p.id === personaId) || DEMO_PERSONAS[0];
    this.state.currentPersona = persona;
    this.state.currentRole = persona.role;
    
    if (persona.role === 'student') {
      this.state.currentView = 'student';
      if (persona.studentId) {
        this.state.activeStudentId = persona.studentId;
      }
    } else if (persona.role === 'industry') {
      this.state.currentView = 'industry';
    } else if (persona.role === 'faculty') {
      this.state.currentView = 'faculty';
    } else if (persona.role === 'institution') {
      this.state.currentView = 'institution';
    }
    
    this.saveState();
  }

  setRole(role) {
    this.state.currentRole = role;
    const matchedPersona = DEMO_PERSONAS.find(p => p.role === role);
    if (matchedPersona) {
      this.state.currentPersona = matchedPersona;
      if (matchedPersona.studentId) {
        this.state.activeStudentId = matchedPersona.studentId;
      }
    }
    this.state.currentView = role;
    this.saveState();
  }

  setActiveStudent(studentId) {
    this.state.activeStudentId = studentId;
    const matchingPersona = DEMO_PERSONAS.find(p => p.studentId === studentId);
    if (matchingPersona && this.state.currentRole === 'student') {
      this.state.currentPersona = matchingPersona;
    }
    this.saveState();
  }

  getCurrentStudent() {
    const activeId = this.state.activeStudentId || (this.state.currentPersona && this.state.currentPersona.studentId) || 'stu-1';
    return this.state.students.find(s => s.id === activeId) || this.state.students[0];
  }

  getCurrentIndustry() {
    const persona = this.state.currentPersona;
    if (persona && persona.industryId) {
      return this.state.industries.find(i => i.id === persona.industryId) || this.state.industries[0];
    }
    return this.state.industries[0];
  }

  getCurrentFaculty() {
    const persona = this.state.currentPersona;
    if (persona && persona.facultyId) {
      return this.state.faculty.find(f => f.id === persona.facultyId) || this.state.faculty[0];
    }
    return this.state.faculty[0];
  }

  getCurrentInstitution() {
    const persona = this.state.currentPersona;
    if (persona && persona.institutionId) {
      return this.state.institutions.find(i => i.id === persona.institutionId) || this.state.institutions[0];
    }
    return this.state.institutions[0];
  }

  updateStudentSkill(studentId, skillName, newEvidence) {
    const student = this.state.students.find(s => s.id === studentId);
    if (!student) return;

    if (!student.skillScores[skillName]) {
      student.skillScores[skillName] = {
        theory: 50, practical: 50, project: 50, mentor: 50, internship: 50, industry: 50, total: 50, confidence: 'MEDIUM'
      };
    }

    const current = student.skillScores[skillName];
    const updated = { ...current, ...newEvidence };
    
    const total = Math.round(
      (updated.theory * 0.20) +
      (updated.practical * 0.25) +
      (updated.project * 0.20) +
      (updated.mentor * 0.15) +
      (updated.internship * 0.10) +
      (updated.industry * 0.10)
    );

    let activeSources = 0;
    if (updated.theory > 0) activeSources++;
    if (updated.practical > 0) activeSources++;
    if (updated.project > 0) activeSources++;
    if (updated.mentor > 0) activeSources++;
    if (updated.internship > 0) activeSources++;
    if (updated.industry > 0) activeSources++;

    const confidence = activeSources >= 4 ? 'HIGH' : activeSources >= 2 ? 'MEDIUM' : 'LOW';

    student.skillScores[skillName] = {
      ...updated,
      total,
      confidence
    };

    const skillVals = Object.values(student.skillScores).map(s => s.total);
    student.overallReadiness = Math.round(skillVals.reduce((a, b) => a + b, 0) / skillVals.length);

    student.skillGrowthHistory.push({
      month: 'Just Now',
      skill: skillName,
      score: total,
      event: `Verified Assessment & Practical Evidence (${confidence} Confidence)`
    });

    this.saveState();
  }

  updateStudentPrivacy(studentId, newSettings) {
    const student = this.state.students.find(s => s.id === studentId);
    if (student) {
      student.privacySettings = { ...student.privacySettings, ...newSettings };
      this.saveState();
    }
  }

  addOpportunity(opportunity) {
    this.state.opportunities.unshift({
      id: `opp-${Date.now()}`,
      applicantsCount: 0,
      openings: 5,
      ...opportunity
    });
    this.saveState();
  }

  addChallenge(challenge) {
    this.state.challenges.unshift({
      id: `chal-${Date.now()}`,
      submissionsCount: 0,
      status: 'Active',
      ...challenge
    });
    this.saveState();
  }

  applyToOpportunity(opportunityId, studentId) {
    const opp = this.state.opportunities.find(o => o.id === opportunityId);
    if (opp) {
      opp.applicantsCount = (opp.applicantsCount || 0) + 1;
      this.addNotification({
        type: 'success',
        title: 'Application Dispatched with Verified Skill Passport',
        message: `Your verified profile was submitted to ${opp.companyName} for "${opp.title}".`
      });
      this.saveState();
    }
  }

  addNotification(notif) {
    this.state.notifications.unshift({
      id: `notif-${Date.now()}`,
      time: 'Just now',
      read: false,
      ...notif
    });
    this.saveState();
  }

  resetToDefault() {
    localStorage.removeItem(STORAGE_KEY);
    this.state = this.loadInitialState();
    this.saveState();
  }
}

export const store = new Store();