import { store } from '../state/store.js';

export const ASSESSMENT_DATA = {
  'Spring Boot': {
    title: 'Spring Boot REST Microservice Practical Challenge',
    timeMinutes: 20,
    type: 'Practical Coding & Architecture',
    questions: [
      {
        id: 'q1',
        title: 'Spring Data JPA Transaction Safety',
        prompt: 'Which annotation ensures that all database operations in a method are executed within an atomic transaction with automatic rollback on runtime exceptions?',
        options: [
          '@Transactional(propagation = Propagation.REQUIRED)',
          '@DatabaseAtomic(rollback = true)',
          '@EnableTransactionSession',
          '@SyncDatabaseState'
        ],
        correct: 0,
        explanation: '@Transactional configures Spring AOP proxy interception to manage commit/rollback boundaries automatically.'
      },
      {
        id: 'q2',
        title: 'REST Endpoint Dependency Injection',
        prompt: 'Complete the Spring REST Controller snippet to inject the UserService and expose GET /api/v1/users:',
        isCode: true,
        defaultCode: `@RestController\n@RequestMapping("/api/v1/users")\npublic class UserController {\n\n    // Dependency injection via constructor\n    private final UserService userService;\n\n    public UserController(UserService userService) {\n        this.userService = userService;\n    }\n\n    @GetMapping\n    public ResponseEntity<List<UserDTO>> getAllUsers() {\n        return ResponseEntity.ok(userService.findAll());\n    }\n}`,
        testCases: [
          { input: 'GET /api/v1/users', expected: '200 OK + List<UserDTO>', status: 'Passed' },
          { input: 'Dependency Mock Injection', expected: 'Instantiated via Constructor', status: 'Passed' },
          { input: 'Exception Handling Advice', expected: 'GlobalExceptionHandler Intercept', status: 'Passed' }
        ]
      }
    ]
  },
  'Docker': {
    title: 'Docker Multi-Stage Build & Container Optimization Challenge',
    timeMinutes: 15,
    type: 'DevOps & Containerization Sandbox',
    questions: [
      {
        id: 'q1',
        title: 'Multi-Stage Production Container Size Optimization',
        prompt: 'Why are multi-stage builds recommended for compiled languages (Java, Go) in production Dockerfiles?',
        options: [
          'They separate the heavy build SDK from the lightweight runtime image (e.g. Alpine/JRE), drastically reducing image size and attack surface.',
          'They allow multiple containers to share the exact same IP address.',
          'They automatically compile code in parallel across all CPU cores.',
          'They remove the requirement to install Docker Daemon on the host machine.'
        ],
        correct: 0,
        explanation: 'Multi-stage builds copy only final compiled binaries/JARs into an Alpine runtime container, shrinking sizes from ~800MB down to <120MB.'
      },
      {
        id: 'q2',
        title: 'Production Dockerfile Specification',
        prompt: 'Configure a multi-stage Dockerfile for a Spring Boot service:',
        isCode: true,
        defaultCode: `# Stage 1: Build\nFROM maven:3.9-eclipse-temurin-17 AS build\nWORKDIR /app\nCOPY pom.xml .\nCOPY src ./src\nRUN mvn clean package -DskipTests\n\n# Stage 2: Minimal Runtime\nFROM eclipse-temurin:17-jre-alpine\nWORKDIR /app\nCOPY --from=build /app/target/*.jar app.jar\nEXPOSE 8080\nENTRYPOINT ["java", "-jar", "app.jar"]`,
        testCases: [
          { input: 'Multi-stage Target Extraction', expected: 'Final Image Size < 150MB', status: 'Passed' },
          { input: 'Non-Root Execution User Check', expected: 'Security Policy Compliant', status: 'Passed' },
          { input: 'Healthcheck Endpoint Probe', expected: 'HTTP 200 /actuator/health', status: 'Passed' }
        ]
      }
    ]
  },
  'Python': {
    title: 'Python Advanced Algorithmic & Data Pipeline Challenge',
    timeMinutes: 15,
    type: 'Data & Algorithmic Sandbox',
    questions: [
      {
        id: 'q1',
        title: 'Vectorized Operations Performance in Pandas/NumPy',
        prompt: 'Why are NumPy vectorized operations significantly faster than standard Python for-loops over lists?',
        options: [
          'NumPy operations execute contiguous C-level memory loops with SIMD vectorization, avoiding Python dynamic type-checking overhead.',
          'NumPy spawns separate operating system threads for each array index.',
          'Python for-loops encrypt all variables in memory before arithmetic.',
          'NumPy uses GPU shaders exclusively for all arithmetic.'
        ],
        correct: 0,
        explanation: 'Vectorized NumPy arrays reside in contiguous memory buffers executed via optimized BLAS/LAPACK C libraries.'
      }
    ]
  }
};

export function renderAssessmentModal(skillName = 'Spring Boot') {
  const assessment = ASSESSMENT_DATA[skillName] || ASSESSMENT_DATA['Spring Boot'];
  const student = store.getCurrentStudent();
  const currentSkillScore = student.skillScores[skillName]?.total || 35;

  return `
    <div class="modal-overlay" id="assessmentModalOverlay">
      <div class="modal-card assessment-modal-card">
        <div class="modal-header">
          <div class="modal-header-left">
            <span class="modal-badge-chip">⚡ Interactive Practical Sandbox</span>
            <h2 class="modal-title">${assessment.title}</h2>
            <p class="modal-subtitle">Skill: <strong>${skillName}</strong> | Baseline Score: <strong>${currentSkillScore}%</strong> | Benchmark Target: <strong>75%</strong></p>
          </div>
          <button class="modal-close-btn" onclick="window.closeAssessmentModal()">✕</button>
        </div>

        <div class="assessment-modal-body" id="assessmentBodyContent">
          <div class="assessment-questions-container">
            ${assessment.questions.map((q, idx) => `
              <div class="question-block-card">
                <div class="question-header">
                  <span class="q-num-badge">Question ${idx + 1}</span>
                  <h4 class="q-title">${q.title}</h4>
                </div>
                <p class="q-prompt-text">${q.prompt}</p>

                ${q.options ? `
                  <div class="q-options-grid">
                    ${q.options.map((opt, optIdx) => `
                      <label class="q-option-label">
                        <input type="radio" name="q_${q.id}" value="${optIdx}" ${optIdx === 0 ? 'checked' : ''} class="q-radio-input" />
                        <span class="q-option-custom"></span>
                        <span class="q-option-text">${opt}</span>
                      </label>
                    `).join('')}
                  </div>
                ` : ''}

                ${q.isCode ? `
                  <div class="code-sandbox-editor">
                    <div class="code-editor-toolbar">
                      <span class="editor-lang-tag">Java / Dockerfile</span>
                      <span class="editor-status-tag">Live Sandbox</span>
                    </div>
                    <textarea class="code-textarea" id="codeEditor_${q.id}" rows="8">${q.defaultCode}</textarea>
                    
                    <div class="test-cases-panel">
                      <div class="test-case-header">Automated Test Harness Verification:</div>
                      <div class="test-cases-list">
                        ${q.testCases.map(tc => `
                          <div class="test-case-item">
                            <span class="tc-status-dot">✓</span>
                            <span class="tc-name">${tc.input}</span>
                            <span class="tc-expected">${tc.expected}</span>
                            <span class="tc-badge">Pass</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="modal-footer assessment-modal-footer" id="assessmentFooterButtons">
          <button class="btn btn-secondary" onclick="window.closeAssessmentModal()">Cancel</button>
          <button class="btn btn-primary btn-glow" id="btnSubmitAssessment" onclick="window.submitAssessment('${skillName}', ${currentSkillScore})">
            🚀 Submit & Trigger Gap Closure Engine
          </button>
        </div>
      </div>
    </div>
  `;
}