import type { Course } from "@/lib/content/courses";

type SubjectDetail = {
  summary: string;
  outcomes: string[];
  modules: string[];
};

const SUBJECT_DETAILS: Record<string, SubjectDetail> = {
  "Artificial Intelligence": {
    summary:
      "Start from how models actually learn, then build, evaluate and ship a small AI feature. The course is practical throughout: every concept is followed by something you implement.",
    outcomes: [
      "Explain how a model is trained and where it fails",
      "Prepare data and evaluate results honestly",
      "Use an AI API in a working application",
      "Read a model card and ask the right questions",
      "Ship a small, documented project",
    ],
    modules: [
      "Foundations: what models learn",
      "Data preparation and feature thinking",
      "Training, evaluation and error analysis",
      "Working with AI APIs",
      "Applied project and review",
    ],
  },
  "Computer Science": {
    summary:
      "A programming course that treats the browser as the classroom: you write code from the first lesson, with no setup between you and the exercise.",
    outcomes: [
      "Write and debug programs with confidence",
      "Choose appropriate data structures",
      "Read and reason about algorithms",
      "Build and deploy a small web application",
      "Review your own code before someone else does",
    ],
    modules: [
      "Programming fundamentals",
      "Data structures in practice",
      "Algorithms and complexity",
      "Building for the web",
      "Capstone project and review",
    ],
  },
  "Data Science": {
    summary:
      "Learn to take a messy question and a messy dataset and produce an answer someone can act on — with the working shown, not hidden.",
    outcomes: [
      "Clean and inspect a real dataset",
      "Apply the statistics that actually matter",
      "Visualise findings without misleading",
      "Build a repeatable analysis workflow",
      "Present a conclusion with its limits",
    ],
    modules: [
      "Working with data",
      "Statistics for decisions",
      "Visualisation and narrative",
      "Analysis workflow",
      "Project and review",
    ],
  },
  Business: {
    summary:
      "For people who have to make and defend decisions: how markets, operations and metrics fit together, applied to a real case rather than a list of frameworks.",
    outcomes: [
      "Analyse a market and a customer segment",
      "Read the numbers behind a business",
      "Plan an initiative with checkable assumptions",
      "Write a recommendation a team can act on",
      "Present trade-offs instead of certainties",
    ],
    modules: [
      "How a business actually works",
      "Customers, markets and positioning",
      "Operations and delivery",
      "Finance and metrics",
      "Strategy project and review",
    ],
  },
  Design: {
    summary:
      "Research, structure, prototype, test. The course is built around producing a case study you would be willing to show in an interview.",
    outcomes: [
      "Run a short piece of user research",
      "Turn findings into structure and flows",
      "Build an accessible interface",
      "Test a prototype and act on what you see",
      "Write up the work as a case study",
    ],
    modules: [
      "Research and framing",
      "Information architecture",
      "Interface craft and accessibility",
      "Prototyping and testing",
      "Case study and review",
    ],
  },
};

const FALLBACK: SubjectDetail = {
  summary:
    "A structured, practice-led course. Lessons alternate between explanation and exercises, and finish with a project you keep.",
  outcomes: [
    "Understand the core concepts",
    "Practise them in the sandbox",
    "Apply them to a small project",
    "Get feedback on the result",
  ],
  modules: [
    "Foundations",
    "Core concepts",
    "Applied practice",
    "Project and review",
  ],
};

export function courseDetail(course: Course): SubjectDetail {
  return SUBJECT_DETAILS[course.subject] ?? FALLBACK;
}
