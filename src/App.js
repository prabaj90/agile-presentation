import React, { useMemo, useState, useEffect, useRef } from 'react';
import { jsPDF } from 'jspdf';
import './App.css';

const agileCoreValues = [
  'Individuals and interactions over processes and tools',
  'Working software over comprehensive documentation',
  'Customer collaboration over contract negotiation',
  'Responding to change over following a plan'
];

const agilePrinciples = [
  'Deliver small increments frequently',
  'Maintain fast feedback loops',
  'Embrace change throughout development',
  'Keep teams empowered and cross-functional'
];

const jenkinsPlugins = [
  {
    category: 'Version Control & Collaboration',
    plugins: [
      { name: 'Git Plugin', description: 'Git integration for source code management' },
      { name: 'GitHub Integration', description: 'GitHub webhooks and status updates' },
      { name: 'Bitbucket Plugin', description: 'Bitbucket Server and Cloud integration' },
      { name: 'Slack Notification', description: 'Real-time notifications to Slack channels' }
    ]
  },
  {
    category: 'Build & Testing',
    plugins: [
      { name: 'Pipeline', description: 'Jenkins Pipeline for complex build workflows' },
      { name: 'Docker Pipeline', description: 'Docker integration for containerized builds' },
      { name: 'JUnit', description: 'Unit test result reporting and visualization' },
      { name: 'SonarQube Scanner', description: 'Code quality analysis and reporting' }
    ]
  },
  {
    category: 'Deployment & Infrastructure',
    plugins: [
      { name: 'Kubernetes CLI', description: 'Kubernetes cluster deployment and management' },
      { name: 'AWS Steps', description: 'AWS service integration for cloud deployments' },
      { name: 'Azure Credentials', description: 'Azure authentication and resource management' },
      { name: 'Terraform', description: 'Infrastructure as Code provisioning' }
    ]
  },
  {
    category: 'Agile & Project Management',
    plugins: [
      { name: 'Jira Integration', description: 'Jira issue tracking and workflow integration' },
      { name: 'TestLink', description: 'Test case management and execution tracking' },
      { name: 'Email Extension', description: 'Advanced email notifications with templates' },
      { name: 'Build Monitor', description: 'Real-time build status dashboard' }
    ]
  }
];

const fallbackImage = 'https://via.placeholder.com/1200x600.png?text=Image+not+available';

const handleImageError = (e) => {
  e.target.onerror = null;
  e.target.src = fallbackImage;
  e.target.alt = 'Fallback image: original workflow image could not be loaded';
};

const pipelineStages = [
  { id: 'checkout', name: 'Checkout', status: 'pending', duration: 30 },
  { id: 'build', name: 'Build', status: 'pending', duration: 120 },
  { id: 'unit-test', name: 'Unit Tests', status: 'pending', duration: 90 },
  { id: 'integration-test', name: 'Integration Tests', status: 'pending', duration: 180 },
  { id: 'staging-deploy', name: 'Staging Deploy', status: 'pending', duration: 60 },
  { id: 'approval', name: 'Approval Gate', status: 'pending', duration: 0 },
  { id: 'production-deploy', name: 'Production Deploy', status: 'pending', duration: 45 }
];

const recapQuiz = [
  {
    question: 'What is the correct semantic version bump for non-breaking feature additions?',
    options: ['Patch', 'Minor', 'Major'],
    answer: 'Minor'
  },
  {
    question: 'Which Agile phase focuses on estimating user stories and setting sprint goals?',
    options: ['Product Vision', 'Sprint Planning', 'Review & Feedback'],
    answer: 'Sprint Planning'
  },
  {
    question: 'In the Sprint Planning phase, story points are primarily for?',
    options: ['Absolute hours', 'Relative complexity', 'Bug count'],
    answer: 'Relative complexity'
  },
  {
    question: 'What should a retrospective output?',
    options: ['Production deployment', 'Improvement action items', 'Backlog grooming'],
    answer: 'Improvement action items'
  },
  {
    question: 'A canary release is best described as:',
    options: ['Deploy to all users at once', 'Deploy to small subset first', 'Never deploy in production'],
    answer: 'Deploy to small subset first'
  }
];

const agileWorkflows = [
  {
    id: 1,
    title: 'Sprint Planning to Delivery',
    description:
      'Map planning, development, review, and release as a continuous loop with clear owner handoffs and status gates.',
    image:
      'https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=800&q=80',
    steps: [
      'Product Owner defines sprint goal',
      'Team commits to user stories',
      'Daily standups track progress',
      'Sprint review demonstrates work'
    ]
  },
  {
    id: 2,
    title: 'Jenkins CI/CD Pipeline',
    description:
      'Automated pipeline using Jenkins for continuous integration and deployment: code commit triggers build, test, and deployment stages.',
    image:
      'https://images.unsplash.com/photo-1581091012184-7e1805a6a6f0?auto=format&fit=crop&w=800&q=80',
    steps: [
      'Developer pushes code to Git repository',
      'Jenkins webhook triggers pipeline execution',
      'Build stage: Compile code and run unit tests',
      'Test stage: Execute integration and UI tests',
      'Deploy stage: Push to staging environment',
      'Approval gate: Manual review before production',
      'Production deployment with rollback capability'
    ],
    jenkinsfile: `pipeline {
  agent any

  environment {
    DOCKER_IMAGE = 'myapp:\${BUILD_NUMBER}'
    STAGING_ENV = 'staging.mycompany.com'
    PROD_ENV = 'prod.mycompany.com'
  }

  stages {
    stage('Checkout') {
      steps {
        git branch: 'main',
            url: 'https://github.com/myorg/myapp.git'
      }
    }

    stage('Build') {
      steps {
        sh 'npm install'
        sh 'npm run build'
        sh 'docker build -t \${DOCKER_IMAGE} .'
      }
    }

    stage('Unit Tests') {
      steps {
        sh 'npm run test:unit'
        junit 'test-results/unit/*.xml'
      }
    }

    stage('Integration Tests') {
      steps {
        sh 'npm run test:integration'
        sh 'docker run -d --name test-container \${DOCKER_IMAGE}'
        sh 'npm run test:e2e'
        sh 'docker stop test-container'
      }
    }

    stage('Deploy to Staging') {
      steps {
        sh 'docker tag \${DOCKER_IMAGE} \${STAGING_ENV}/\${DOCKER_IMAGE}'
        sh 'docker push \${STAGING_ENV}/\${DOCKER_IMAGE}'
        sh 'kubectl set image deployment/myapp app=\${STAGING_ENV}/\${DOCKER_IMAGE} --namespace=staging'
      }
    }

    stage('Approval Gate') {
      steps {
        input message: 'Deploy to Production?',
              ok: 'Deploy',
              submitterParameter: 'APPROVER'
      }
    }

    stage('Deploy to Production') {
      steps {
        sh 'docker tag \${DOCKER_IMAGE} \${PROD_ENV}/\${DOCKER_IMAGE}'
        sh 'docker push \${PROD_ENV}/\${DOCKER_IMAGE}'
        sh 'kubectl set image deployment/myapp app=\${PROD_ENV}/\${DOCKER_IMAGE} --namespace=production'
      }
    }
  }

  post {
    always {
      sh 'docker rmi \${DOCKER_IMAGE} || true'
      cleanWs()
    }
    success {
      slackSend channel: '#deployments',
                color: 'good',
                message: "Pipeline succeeded: \${currentBuild.fullDisplayName}"
    }
    failure {
      slackSend channel: '#deployments',
                color: 'danger',
                message: "Pipeline failed: \${currentBuild.fullDisplayName}"
    }
  }
}`
  },
  {
    id: 3,
    title: 'Feedback Loop Workflow',
    description:
      'Show feedback capture from stakeholders, analysis, backlog update, and sprint adaptation for course correction.',
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    steps: [
      'Stakeholders provide feedback during demo',
      'Product Owner analyzes feedback impact',
      'Backlog items updated with new priorities',
      'Team adapts sprint plan based on insights'
    ]
  }
];

const agilePhases = [
  {
    id: 1,
    title: 'Product Vision & Planning',
    duration: 10,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    description:
      'Define goals, stakeholder needs, project scope, and release roadmap with product owner, scrum master, and dev team.',
    outcomes: ['Project charter', 'Stakeholder alignment', 'Initial backlog'],
    speakerNotes: [
      'Introduce Agile value proposition and stakeholders.',
      'Explain how vision-driven planning reduces risk and aligns teams.',
      'Share example product vision and roadmap milestones.'
    ],
    takeaways: [
      'Agile vision starts with customer outcome and measurable goals.',
      'Align stakeholders early to avoid scope creep and rework.',
      'Use MVP planning to deliver value quickly and iterate.'
    ],
    examples: [
      'E-commerce platform: "Build a seamless shopping experience that increases conversion by 30% within 6 months"',
      'Healthcare app: "Create a patient portal that reduces appointment no-shows by 25% and improves patient satisfaction"',
      'Banking software: "Develop a mobile banking app with biometric authentication and real-time fraud detection"',
      'Educational platform: "Launch an adaptive learning system that personalizes curriculum for 10,000+ students"'
    ]
  },
  {
    id: 2,
    title: 'Backlog Creation & Prioritization',
    duration: 8,
    image: 'https://images.unsplash.com/photo-1581092580499-9072025bf34d?auto=format&fit=crop&w=1200&q=80',
    description:
      'Collect user stories, acceptance criteria, and prioritize by value/risk in product backlog.',
    outcomes: ['Prioritized backlog', 'Estimation', 'Definition of Ready'],
    speakerNotes: [
      'Describe backlog grooming activities and stakeholder involvement.',
      'Show how WSJF or MOSCOW can be used for prioritization.',
      'Highlight the connection to continuous delivery.'
    ],
    takeaways: [
      'Regular backlog refinement keeps priorities aligned with business goals.',
      'Clear acceptance criteria avoid misunderstanding during development.',
      'Balance new features vs technical debt for sustainable delivery.'
    ],
    examples: [
      'User Story: "As a customer, I want to filter products by price range so that I can find items within my budget"',
      'Epic: "Implement secure payment processing" with subtasks for PCI compliance, multiple payment methods, and fraud detection',
      'Spike: "Research and prototype AI-powered product recommendations" to validate technical feasibility',
      'Bug: "Fix checkout page crash on mobile devices" prioritized as P0 due to revenue impact'
    ]
  },
  {
    id: 3,
    title: 'Sprint Planning',
    duration: 10,
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    description:
      'Decide sprint goal, choose backlog items, and commit to deliverables for the iteration.',
    outcomes: ['Sprint backlog', 'Task breakdown', 'Capacity plan'],
    speakerNotes: [
      'Present sprint goals and team commitments.',
      'Explain planning poker and how estimates influence scope.',
      'Discuss cross-team dependencies and risk handling.'
    ],
    takeaways: [
      'Sprint planning should result in a committed sprint backlog and clear sprint goal.',
      'Story points are relative; maintain team-specific calibration for accuracy.',
      'Re-plan only when significant new information emerges to avoid churn.'
    ],
    storyPointsMethod: {
      title: 'Story Points Estimation Method',
      description: 'Relative estimation technique using Fibonacci sequence to measure complexity and effort',
      fibonacciScale: [1, 2, 3, 5, 8, 13, 21],
      process: [
        'Product Owner reads user story aloud',
        'Team discusses assumptions and questions',
        'Each team member privately selects card (1, 2, 3, 5, 8, 13, 21)',
        'All cards revealed simultaneously',
        'Discuss variance if estimates differ',
        'Re-vote until consensus reached',
        'Document final estimate and reasoning'
      ],
      guidelines: [
        'Use relative sizing - compare to previously estimated stories',
        'Consider complexity, effort, risk, and uncertainty',
        'Break down large stories (>13 points) into smaller ones',
        'Include time for testing, documentation, and integration',
        'Team velocity determines how many points can be committed'
      ]
    },
    examples: [
      'Sprint Goal: "Complete user authentication flow and enable social login for improved user onboarding"',
      'Capacity Planning: 6 developers × 8 days × 6 hours = 288 hours, minus 20% for meetings = 230 available hours',
      'Planning Poker: Team estimates user story complexity - votes: 3, 5, 8, 13 - discuss variance and agree on 8 points',
      'Dependency Management: "Cannot start payment integration until API team completes authentication endpoints"',
      'Story Points Example 1: "As a user, I want to login with Google OAuth" - Estimated 5 points (includes API integration, UI changes, error handling)',
      'Story Points Example 2: "As a user, I want to reset my password via email" - Estimated 3 points (existing email service, simple form)',
      'Story Points Example 3: "As a user, I want to view my order history with filters" - Estimated 8 points (database queries, pagination, complex UI)',
      'Story Points Example 4: "As a user, I want to receive SMS notifications" - Estimated 13 points (third-party SMS integration, rate limiting, user preferences)',
      'Velocity Calculation: Previous sprint completed 32 points, current sprint commits to 28 points for sustainable pace',
      'Risk Adjustment: "Payment story increased from 5 to 8 points due to PCI compliance requirements discovered during discussion"'
    ]
  },
  {
    id: 4,
    title: 'Execution: Build & Validate',
    duration: 12,
    image: 'https://images.unsplash.com/photo-1559757175-570b61dab2b4?auto=format&fit=crop&w=1200&q=80',
    description:
      'Develop features in iterative cycles. Daily standups ensure visibility; continuous integration validates quality.',
    outcomes: ['Working increments', 'CI pipeline pass', 'Automated tests'],
    speakerNotes: [
      'Show CI/CD pipeline flow and tools (Jenkins, GitHub Actions, etc).',
      'Explain importance of test automation and code reviews.',
      'Emphasize continuous feedback from demos and integration tests.'
    ],
    takeaways: [
      'Continuous integration catches issues early and improves team confidence.',
      'Automated tests should be part of the definition of done.',
      'Maintain a fast feedback loop with short build and test durations.'
    ],
    examples: [
      'Daily Standup: "Yesterday: completed login UI. Today: integrate with auth API. Blockers: waiting for API documentation"',
      'Code Review: "Approved PR #247 - added input validation and error handling for user registration form"',
      'CI Pipeline: Build #156 passed - 94% test coverage, security scan clean, performance benchmarks met',
      'Test Automation: "Added 15 new integration tests covering payment flow edge cases, all passing in CI"'
    ]
  },
  {
    id: 5,
    title: 'Review & Feedback',
    duration: 8,
    image: 'https://images.unsplash.com/photo-1498079022511-d15614cb1c02?auto=format&fit=crop&w=1200&q=80',
    description:
      'Demo working software to stakeholders, gather feedback, and adjust backlog for next sprint.',
    outcomes: ['Sprint demo', 'Acceptance feedback', 'Improvement items'],
    speakerNotes: [
      'Demonstrate how to run effective sprint reviews.',
      'Show stakeholder feedback capture techniques.',
      'Link feedback to backlog updates and reprioritization.'
    ],
    takeaways: [
      'Stakeholder feedback should directly influence backlog priorities.',
      'Review sessions are learning events, not blame sessions.',
      'Capture decisions and next actions immediately after demo.'
    ],
    examples: [
      'Sprint Demo: "Completed user dashboard with real-time analytics - stakeholders requested dark mode toggle"',
      'Feedback Session: "Users love the new search filters but want saved search functionality - adding to backlog"',
      'Acceptance Criteria: "All 8 user stories met acceptance criteria, 2 were rejected due to missing error states"',
      'Metrics Review: "Sprint velocity: 34 points, 95% on-time delivery, 3 production bugs found and fixed"'
    ]
  },
  {
    id: 6,
    title: 'Retrospective & Improvement',
    duration: 8,
    image: 'https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?auto=format&fit=crop&w=1200&q=80',
    description:
      'Reflect on process and team performance; define actionable improvements for next cycle.',
    outcomes: ['Improvement plan', 'Team health', 'Action items'],
    speakerNotes: [
      'Coach facilitation patterns: Start-Stop-Continue, 4Ls, etc.',
      'Explain continuous improvement culture and follow-up.',
      'Plan how to track retrospective action items.'
    ],
    takeaways: [
      'Retrospectives should generate concrete actions with owners and due dates.',
      'Regular process improvements compound over multiple sprints.',
      'Keep retrospectives inclusive to capture diverse team insights.'
    ],
    examples: [
      'Start-Stop-Continue: "Start: daily pair programming. Stop: long meetings. Continue: automated testing"',
      '4Ls Retrospective: "Liked: clear sprint goals. Learned: early testing catches issues. Lacked: stakeholder availability. Longed for: better tools"',
      'Action Items: "Implement automated deployment to staging, reduce meeting time by 25%, add code review checklist"',
      'Team Health: "Morale: 8/10, Communication: 9/10, Technical debt: needs attention, Process efficiency: improving"'
    ]
  },
  {
    id: 7,
    title: 'Release & Delivery',
    duration: 8,
    image: 'https://images.unsplash.com/photo-1531497865147-98030d1f2d81?auto=format&fit=crop&w=1200&q=80',
    description:
      'Deploy to production or release candidate, validate readiness, and monitor adoption metrics.',
    outcomes: ['Release notes', 'Deployment', 'Operational monitoring'],
    speakerNotes: [
      'Cover release readiness checklist and governance.',
      'Discuss dark launches, canary releases, and rollback strategies.',
      'Cover production monitoring, support, and post-release review.'
    ],
    takeaways: [
      'Deploy with confidence using feature flags and staged rollouts.',
      'Have rollback and incident response plans before rollout.',
      'Use semantic versioning to communicate change scope to users and partners.'
    ],
    versioning: {
      policy:
        'Use Semantic Versioning (MAJOR.MINOR.PATCH). Major for breaking changes, minor for backward-compatible feature additions, patch for bug fixes and small refinements.',
      decidingFactors: [
        'Major version (X.y.z): incompatible API changes, architecture redesigns, or user-facing behavior changes that require consumers to adapt.',
        'Minor version (x.Y.z): new features, enhancements, or non-breaking functionality additions.',
        'Patch version (x.y.Z): bug fixes, performance improvements, and documentation updates that preserve existing behavior.'
      ],
      examples: [
        'Major update: v1.3.0 -> v2.0.0 when introducing a new authentication flow that changes the login endpoint contracts.',
        'Minor update: v2.0.0 -> v2.1.0 when adding a new user profile widget that does not affect existing APIs.',
        'Patch update: v2.1.0 -> v2.1.1 for a hotfix patch resolving an intermittent null reference error in the purchase flow.'
      ]
    },
    examples: [
      'Release Notes: "v2.1.0: Added user notifications, fixed mobile checkout, improved performance by 40%"',
      'Canary Release: "Deployed to 5% of users first, monitoring error rates and performance metrics for 2 hours"',
      'Rollback Plan: "Database migration backup created, feature flags ready to disable new functionality if needed"',
      'Post-Release: "Deployment successful, monitoring shows 99.9% uptime, user adoption increased by 15% in first 24 hours"',
      'Versioning Decision: Choose minor bump for new optional report feature (v2.1.0 -> v2.2.0) and patch bump for UI typo fix (v2.2.0 -> v2.2.1).'
    ]
  }
];

function App() {
  const [selectedPhaseId, setSelectedPhaseId] = useState(1);
  const [modelText, setModelText] = useState('Click "Generate Model" to create an Agile presentation model.');
  const [moderatorMode, setModeratorMode] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedQuizIndex, setSelectedQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [notePopoverPhaseId, setNotePopoverPhaseId] = useState(null);
  const [timedMode, setTimedMode] = useState(false);
  const [autoMinutes, setAutoMinutes] = useState(2);
  const [timeRemaining, setTimeRemaining] = useState(autoMinutes * 60);

  // Pipeline simulator state
  const [pipelineStagesState, setPipelineStagesState] = useState(pipelineStages);
  const [isPipelineRunning, setIsPipelineRunning] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(-1);
  const [showJenkinsfile, setShowJenkinsfile] = useState(false);

  const timerRef = useRef(null);
  const pipelineTimerRef = useRef(null);

  const selectedPhase = useMemo(
    () => agilePhases.find((phase) => phase.id === selectedPhaseId),
    [selectedPhaseId]
  );

  useEffect(() => {
    if (!presentationMode) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setSelectedPhaseId((current) => Math.min(current + 1, agilePhases.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedPhaseId((current) => Math.max(current - 1, 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [presentationMode]);

  const generatePresentationModel = () => {
    const model = {
      title: 'Agile Delivery Model: Planning to Delivery',
      subtitle: 'Software Engineering Presentation Model',
      overview:
        'Model includes values, principles, and phase-based outcomes to support stakeholder communication and team coaching.',
      coreValues: agileCoreValues,
      principles: agilePrinciples,
      phases: agilePhases.map((phase) => ({
        stage: phase.title,
        description: phase.description,
        outcomes: phase.outcomes,
        examples: phase.examples,
        storyPointsMethod: phase.storyPointsMethod || null,
        versioning: phase.versioning || null
      }))
    };

    setModelText(JSON.stringify(model, null, 2));
  };

  const handleAdvancePhase = () => {
    setSelectedPhaseId((current) => {
      if (current < agilePhases.length) {
        return current + 1;
      }
      setTimedMode(false);
      return current;
    });
  };

  const exportPhaseToPDF = (phase) => {
    const doc = new jsPDF('p', 'mm', 'a4');
    const marginLeft = 10;
    let startY = 20;

    doc.setFontSize(18);
    doc.text(`Phase: ${phase.title}`, marginLeft, startY);
    startY += 10;

    doc.setFontSize(12);
    doc.text(`Duration: ${phase.duration} minutes`, marginLeft, startY);
    startY += 10;

    doc.setFontSize(12);
    doc.text('Description:', marginLeft, startY);
    startY += 6;
    const descLines = doc.splitTextToSize(phase.description, 180);
    doc.setFontSize(11);
    doc.text(descLines, marginLeft, startY);
    startY += descLines.length * 6;

    startY += 5;
    doc.setFontSize(12);
    doc.text('Outcomes:', marginLeft, startY);
    startY += 7;
    phase.outcomes.forEach((outcome, idx) => {
      doc.setFontSize(11);
      doc.text(`- ${outcome}`, marginLeft + 3, startY + idx * 6);
    });
    startY += phase.outcomes.length * 6;

    startY += 5;
    doc.setFontSize(12);
    doc.text('Speaker Notes:', marginLeft, startY);
    startY += 7;
    phase.speakerNotes.forEach((note, idx) => {
      const line = `${idx + 1}. ${note}`;
      const wrapped = doc.splitTextToSize(line, 180);
      doc.setFontSize(11);
      doc.text(wrapped, marginLeft + 3, startY + idx * 6);
    });

    const safeName = phase.title.replace(/[^a-zA-Z0-9_\- ]/g, '').replace(/\s+/g, '_');
    doc.save(`${phase.id}-${safeName}.pdf`);
  };

  const exportAllPhasesToPDF = () => {
    agilePhases.forEach((phase) => exportPhaseToPDF(phase));
  };

  // Pipeline simulator functions
  const startPipelineSimulation = () => {
    if (isPipelineRunning) return;

    setIsPipelineRunning(true);
    setCurrentStageIndex(0);
    setPipelineStagesState(pipelineStages.map(stage => ({ ...stage, status: 'pending' })));

    const runStage = (stageIndex) => {
      if (stageIndex >= pipelineStages.length) {
        setIsPipelineRunning(false);
        setCurrentStageIndex(-1);
        return;
      }

      const stage = pipelineStages[stageIndex];
      setCurrentStageIndex(stageIndex);

      // Update stage to running
      setPipelineStagesState(prev =>
        prev.map((s, i) => i === stageIndex ? { ...s, status: 'running' } : s)
      );

      // Simulate stage duration
      setTimeout(() => {
        // Update stage to completed
        setPipelineStagesState(prev =>
          prev.map((s, i) => i === stageIndex ? { ...s, status: 'completed' } : s)
        );

        // Move to next stage
        runStage(stageIndex + 1);
      }, stage.duration * 100); // Convert seconds to milliseconds, speed up for demo
    };

    runStage(0);
  };

  const stopPipelineSimulation = () => {
    setIsPipelineRunning(false);
    setCurrentStageIndex(-1);
    setPipelineStagesState(pipelineStages.map(stage => ({ ...stage, status: 'pending' })));
    if (pipelineTimerRef.current) {
      clearTimeout(pipelineTimerRef.current);
    }
  };

  const resetPipelineSimulation = () => {
    stopPipelineSimulation();
    setPipelineStagesState(pipelineStages.map(stage => ({ ...stage, status: 'pending' })));
  };

  useEffect(() => {
    if (!timedMode) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    setTimeRemaining(autoMinutes * 60);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setTimeRemaining((prevSeconds) => {
        if (prevSeconds <= 1) {
          handleAdvancePhase();
          return autoMinutes * 60;
        }
        return prevSeconds - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timedMode, autoMinutes]);

  useEffect(() => {
    if (!timedMode) return;
    setTimeRemaining(autoMinutes * 60);
  }, [selectedPhaseId, autoMinutes, timedMode]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = String(timeRemaining % 60).padStart(2, '0');

  return (
    <div className={`App ${presentationMode ? 'presentation-mode' : ''}`}>
      <div className="App-header">
        <h1>Agile Software Engineering Presentation Model</h1>
        <p>
          From planning to delivery, explore each Agile phase. Click any card to view details, then generate a JSON model for presentations.
        </p>
      </div>

      <section className="context-panel">
        <h2>Why this title matters</h2>
        <p>
          This model is built to show software engineering teams how Agile guides projects from initial planning through deployment and continuous improvement.
          It connects high-level vision with sprint execution and aligns team, product, and delivery metrics.
        </p>

        <div className="highlights">
          <div>
            <h3>Core Values</h3>
            <ul>
              {agileCoreValues.map((item, index) => (
                <li key={`value-${index}`}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Key Principles</h3>
            <ul>
              {agilePrinciples.map((item, index) => (
                <li key={`principle-${index}`}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="agenda-panel">
        <h2>1-Hour Presentation Agenda</h2>
        <p>
          Follow this timeline to cover the full session with context, demonstrations, and interactive exercises.
        </p>

        <ol>
          {agilePhases.map((phase) => (
            <li key={`agenda-${phase.id}`}>
              <strong>{phase.title}</strong> ({phase.duration} min): {phase.description}
              <ul>
                {phase.speakerNotes.map((note, idx) => (
                  <li key={`note-${phase.id}-${idx}`}>{note}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p>
          Total planned duration: {agilePhases.reduce((sum, phase) => sum + phase.duration, 0)} minutes.
          Use break points or group discussions to keep the session engaging.
        </p>
      </section>

      <section className="images-workflow-panel">
        <h2>Agile Workflows &amp; Visuals</h2>
        <p>
          These workflow diagrams help presenters communicate practical execution patterns and process discipline across the Agile lifecycle.
        </p>

        <div className="workflow-grid">
          {agileWorkflows.map((workflow) => (
            <article key={workflow.id} className="workflow-card">
              <img
                src={workflow.image}
                alt={workflow.title}
                loading="lazy"
                onError={handleImageError}
              />
              <div className="workflow-content">
                <h3>{workflow.title}</h3>
                <p>{workflow.description}</p>
                <ul>
                  {workflow.steps.map((step, idx) => (
                    <li key={`step-${workflow.id}-${idx}`}>{step}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="jenkins-plugins-panel">
        <h2>Jenkins Plugin Recommendations for Agile Teams</h2>
        <p>
          Essential Jenkins plugins that support Agile development practices, continuous integration, and DevOps workflows.
        </p>

        <div className="plugins-grid">
          {jenkinsPlugins.map((category, categoryIndex) => (
            <div key={`category-${categoryIndex}`} className="plugin-category">
              <h3>{category.category}</h3>
              <ul>
                {category.plugins.map((plugin, pluginIndex) => (
                  <li key={`plugin-${categoryIndex}-${pluginIndex}`}>
                    <strong>{plugin.name}:</strong> {plugin.description}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="pipeline-simulator-panel">
        <h2>Jenkins Pipeline Simulator</h2>
        <p>
          Interactive simulation of a complete CI/CD pipeline. Click "Start Pipeline" to see each stage execute in sequence.
        </p>

        <div className="pipeline-controls">
          <button
            className="pipeline-btn start"
            onClick={startPipelineSimulation}
            disabled={isPipelineRunning}
          >
            {isPipelineRunning ? 'Pipeline Running...' : 'Start Pipeline'}
          </button>
          <button
            className="pipeline-btn stop"
            onClick={stopPipelineSimulation}
            disabled={!isPipelineRunning}
          >
            Stop Pipeline
          </button>
          <button
            className="pipeline-btn reset"
            onClick={resetPipelineSimulation}
          >
            Reset Pipeline
          </button>
          <button
            className="pipeline-btn jenkinsfile"
            onClick={() => setShowJenkinsfile(!showJenkinsfile)}
          >
            {showJenkinsfile ? 'Hide Jenkinsfile' : 'Show Jenkinsfile'}
          </button>
        </div>

        <div className="pipeline-visualization">
          {pipelineStagesState.map((stage, index) => (
            <div
              key={stage.id}
              className={`pipeline-stage ${stage.status} ${index === currentStageIndex ? 'current' : ''}`}
            >
              <div className="stage-header">
                <div className="stage-status">
                  {stage.status === 'pending' && '⏳'}
                  {stage.status === 'running' && '🔄'}
                  {stage.status === 'completed' && '✅'}
                </div>
                <div className="stage-name">{stage.name}</div>
              </div>
              <div className="stage-duration">
                {stage.duration > 0 ? `${stage.duration}s` : 'Manual'}
              </div>
            </div>
          ))}
        </div>

        {showJenkinsfile && (
          <div className="jenkinsfile-display">
            <h3>Jenkins Pipeline Script (Jenkinsfile)</h3>
            <pre>{agileWorkflows.find(w => w.id === 2)?.jenkinsfile}</pre>
          </div>
        )}
      </section>

      <section className="control-panel">
        <h2>Presenter Controls</h2>
        <div className="presenter-controls">
          <label>
            <input
              type="checkbox"
              checked={moderatorMode}
              onChange={(e) => setModeratorMode(e.target.checked)}
            />
            Moderator mode (show speaker notes)
          </label>
          <label>
            <input
              type="checkbox"
              checked={presentationMode}
              onChange={(e) => setPresentationMode(e.target.checked)}
            />
            Presentation mode (hide non-essential controls + keyboard nav)
          </label>

          <div className="timed-mode-inputs">
            <label>
              <input type="checkbox" checked={timedMode} onChange={(e) => setTimedMode(e.target.checked)} />
              Timed mode (auto-advance)
            </label>
            <label>
              Auto-minutes:
              <input
                type="number"
                min="1"
                value={autoMinutes}
                onChange={(e) => setAutoMinutes(Number(e.target.value) || 1)}
              />
            </label>
            <span className="timer-display">{timedMode ? `Time left: ${minutes}:${seconds}` : 'Timed mode inactive'}</span>
          </div>

          <button className="small-btn" onClick={() => setNotePopoverPhaseId(null)}>
            Close notes
          </button>

          <button className="small-btn" onClick={() => exportAllPhasesToPDF()}>
            Export all phases to PDF slides
          </button>
        </div>
      </section>

      <div className="timeline">
        <div className="timeline-track" />
        <div
          className="timeline-progress"
          style={{
            width: `${((selectedPhaseId - 1) / (agilePhases.length - 1)) * 100}%`
          }}
        />

        {agilePhases.map((phase) => {
          const isCompleted = selectedPhaseId >= phase.id;
          return (
            <div
              key={phase.id}
              className={`timeline-step ${isCompleted ? 'completed' : ''} ${selectedPhaseId === phase.id ? 'active' : ''}`}
              onClick={() => setSelectedPhaseId(phase.id)}
            >
              <div className="timeline-dot" />
              <div className="timeline-label">{phase.id}</div>
              <div className="timeline-title">{phase.title}</div>
            </div>
          );
        })}
      </div>

      <div className="board">
        {agilePhases.map((phase) => (
          <div key={phase.id} className="phase-card-wrapper">
            <button
              className={`phase-card ${selectedPhaseId === phase.id ? 'active' : ''}`}
              onClick={() => setSelectedPhaseId(phase.id)}
            >
              <strong>{phase.title}</strong>
            </button>
            <div className="phase-card-actions">
              <button
                className="small-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setNotePopoverPhaseId((prev) => (prev === phase.id ? null : phase.id));
                }}
              >
                {notePopoverPhaseId === phase.id ? 'Hide notes' : 'Show notes'}
              </button>
              <button className="small-btn" onClick={() => exportPhaseToPDF(phase)}>
                Export slide PDF
              </button>
            </div>

            {moderatorMode && notePopoverPhaseId === phase.id && (
              <div className="speaker-note-popover">
                <h4>Speaker Notes: {phase.title}</h4>
                <ul>
                  {phase.speakerNotes.map((note, idx) => (
                    <li key={`popover-note-${phase.id}-${idx}`}>{note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <section className="details-panel">
        <h2>{selectedPhase.title}</h2>
        {selectedPhase.image && (
          <img
            className="phase-detail-image"
            src={selectedPhase.image}
            alt={`${selectedPhase.title} workflow`}
            onError={handleImageError}
          />
        )}
        <p>{selectedPhase.description}</p>
        <ul>
          {selectedPhase.outcomes.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        {selectedPhase.takeaways && (
          <div className="takeaway-card">
            <h3>Phase Takeaways</h3>
            <ul>
              {selectedPhase.takeaways.map((takeaway, idx) => (
                <li key={`takeaway-${idx}`}>{takeaway}</li>
              ))}
            </ul>
          </div>
        )}
        {selectedPhase.versioning && (
          <div className="versioning-details">
            <h3>Versioning & Release Decision</h3>
            <p>{selectedPhase.versioning.policy}</p>
            <h4>Deciding factors</h4>
            <ul>
              {selectedPhase.versioning.decidingFactors.map((factor, idx) => (
                <li key={`versioning-factor-${idx}`}>{factor}</li>
              ))}
            </ul>
            <h4>Examples</h4>
            <ul>
              {selectedPhase.versioning.examples.map((example, idx) => (
                <li key={`versioning-example-${idx}`}>{example}</li>
              ))}
            </ul>
          </div>
        )}
        {selectedPhase.storyPointsMethod && (
          <div className="story-points-method">
            <h3>{selectedPhase.storyPointsMethod.title}</h3>
            <p>{selectedPhase.storyPointsMethod.description}</p>
            <div className="fibonacci-scale">
              <h4>Fibonacci Scale: {selectedPhase.storyPointsMethod.fibonacciScale.join(', ')}</h4>
            </div>
            <div className="estimation-process">
              <h4>Estimation Process:</h4>
              <ol>
                {selectedPhase.storyPointsMethod.process.map((step, idx) => (
                  <li key={`process-${idx}`}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="estimation-guidelines">
              <h4>Guidelines:</h4>
              <ul>
                {selectedPhase.storyPointsMethod.guidelines.map((guideline, idx) => (
                  <li key={`guideline-${idx}`}>{guideline}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
        <div className="phase-examples">
          <h3>Real-Time Examples</h3>
          <ul>
            {selectedPhase.examples.map((example, idx) => (
              <li key={`example-${idx}`}>{example}</li>
            ))}
          </ul>
        </div>

        <div className="quiz-toggle-panel">
          <button
            className="small-btn"
            onClick={() => {
              setShowQuiz((prev) => !prev);
              setQuizResult(null);
            }}
          >
            {showQuiz ? 'Hide Recap Quiz' : 'Show Recap Quiz'}
          </button>
        </div>

        {showQuiz && (
          <div className="recap-quiz">
            <h3>Recap Quiz</h3>
            <p>{recapQuiz[selectedQuizIndex].question}</p>
            <div className="quiz-options">
              {recapQuiz[selectedQuizIndex].options.map((option) => (
                <button
                  key={option}
                  className={`small-btn quiz-option ${quizAnswers[selectedQuizIndex] === option ? 'selected' : ''}`}
                  onClick={() => setQuizAnswers((prev) => ({ ...prev, [selectedQuizIndex]: option }))}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="quiz-controls">
              <button
                className="small-btn"
                onClick={() => setSelectedQuizIndex((index) => Math.max(index - 1, 0))}
                disabled={selectedQuizIndex === 0}
              >
                Previous
              </button>
              <button
                className="small-btn"
                onClick={() => setSelectedQuizIndex((index) => Math.min(index + 1, recapQuiz.length - 1))}
                disabled={selectedQuizIndex === recapQuiz.length - 1}
              >
                Next
              </button>
              <button
                className="small-btn"
                onClick={() => {
                  const correct = recapQuiz.reduce((count, quiz, index) => {
                    return count + (quizAnswers[index] === quiz.answer ? 1 : 0);
                  }, 0);
                  setQuizResult(`Score: ${correct} / ${recapQuiz.length}`);
                }}
              >
                Submit
              </button>
            </div>
            {quizResult && (
              <div className="quiz-result">
                <strong>{quizResult}</strong>
                <ul>
                  {recapQuiz.map((quiz, index) => (
                    <li key={`quiz-result-${index}`}>
                      Q{index + 1}: {quiz.question} - Answer: {quiz.answer} | Your answer: {quizAnswers[index] || 'None'}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {moderatorMode && (
          <div className="speaker-notes">
            <h3>Speaker Notes</h3>
            <ol>
              {selectedPhase.speakerNotes.map((note, idx) => (
                <li key={`selected-note-${idx}`}>{note}</li>
              ))}
            </ol>
          </div>
        )}
        <div className="details-buttons">
          <button className="generate-btn" onClick={generatePresentationModel}>
            Generate Model
          </button>
          <button className="generate-btn" onClick={() => exportPhaseToPDF(selectedPhase)}>
            Export Current Phase to PDF
          </button>
        </div>
      </section>

      <section className="output-panel">
        <h3>Generated Model JSON</h3>
        <pre>{modelText}</pre>
      </section>
    </div>
  );
}

export default App;
