// One source of truth: a skill appears on the site only if a project below lists it.
export type Project = {
  slug: string;
  name: string;
  kind: string;
  status?: string;
  summary: string;
  skills: string[];
  problem: string;
  solution: string;
  flow: string[];
  details: string[];
  results?: { label: string; value: number }[];
  gallery?: { src: string; alt: string }[];
  links: { label: string; href: string }[];
  note?: string;
};

const gh = "https://github.com/AdilSaeed0347";
const raw = "https://raw.githubusercontent.com/AdilSaeed0347";
const crop = `${raw}/CropYield-Prediction-ML-Pipeline/main/Outputs`;

export const projects: Project[] = [
  {
    slug: "insightfolio",
    name: "InsightFolio",
    kind: "Full-stack AI · team of four",
    summary: "A portfolio with a chatbot that answers questions about my work.",
    skills: ["Python", "FastAPI", "RAG", "LLMs", "JavaScript"],
    problem: "A static portfolio cannot answer a visitor's questions.",
    solution: "A chatbot that retrieves passages from my profile data and writes an answer with a language model. I was project lead, AI engineer and full-stack developer.",
    flow: ["Visitor question", "FastAPI", "FAISS + BM25 retrieval", "Groq-hosted LLM", "Answer"],
    details: ["Semantic search (FAISS) is combined with keyword search (BM25).", "Text is embedded with the all-MiniLM-L6-v2 sentence-transformers model."],
    links: [{ label: "Live site", href: "https://insightfolio-frontend.vercel.app/" }, { label: "Code", href: `${gh}/InsightFolio` }],
  },
  {
    slug: "amsaq-scholarfit",
    name: "AMSAQ ScholarFit",
    kind: "Web platform",
    status: "In progress",
    summary: "Helps students find scholarships and check how ready they are to apply.",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "Testing"],
    problem: "Scholarship requirements and deadlines are hard to keep track of, starting with Pakistani students applying abroad.",
    solution: "A scholarship directory with saved deadlines, eligibility checks and application readiness. It never promises admission or selection.",
    flow: ["Next.js frontend", "Eligibility and deadline logic", "FastAPI backend"],
    details: ["Frontend logic and backend rules are covered by automated tests.", "Deadlines can be added to a calendar.", "Accounts and a database are planned, not built yet."],
    links: [],
    note: "The code is not public yet.",
  },
  {
    slug: "crop-yield",
    name: "Crop Yield Prediction",
    kind: "Machine learning pipeline",
    summary: "Predicts crop yield from weather, soil and fertiliser inputs.",
    skills: ["Python", "Machine learning", "scikit-learn", "XGBoost", "Data analysis"],
    problem: "Yield depends on many interacting conditions, so a straight-line model misses much of the pattern.",
    solution: "A pipeline that cleans the data, engineers features and compares several regression models.",
    flow: ["Raw data", "Cleaning and KNN imputation", "Feature engineering", "Model tuning", "Evaluation"],
    details: ["Engineered NPK ratios, a weather index and soil indices.", "Tuned with grid search and checked with cross-validation.", "Used SHAP to see which features matter."],
    results: [{ label: "XGBoost", value: 0.976 }, { label: "Random forest", value: 0.975 }, { label: "Gradient boosting", value: 0.924 }, { label: "Linear regression", value: 0.647 }, { label: "ElasticNet", value: 0.322 }],
    gallery: [
      { src: `${crop}/shap_feature_importance_summary.png`, alt: "SHAP feature importance summary" },
      { src: `${crop}/Heatmap.png`, alt: "Correlation heatmap of the features" },
    ],
    links: [{ label: "Code", href: `${gh}/CropYield-Prediction-ML-Pipeline` }],
  },
  {
    slug: "giki-chatbot",
    name: "GIKI Prospectus Chatbot",
    kind: "Internship project",
    summary: "Answers questions about a university prospectus in English and Urdu.",
    skills: ["Python", "RAG", "LLMs", "NLP"],
    problem: "Finding one answer in a long prospectus takes time.",
    solution: "A retrieval-augmented chatbot with document parsing, vector search, chat export and a Gradio interface, built during my GIKI internship.",
    flow: ["Documents", "Chunking", "FAISS index", "LLM", "Gradio chat"],
    details: ["Reads PDF, DOCX and TXT files.", "Keeps conversation history for follow-up questions."],
    gallery: [{ src: `${raw}/GIKI_RAG_CHATBOT/main/Conversation.png`, alt: "A conversation with the GIKI chatbot" }],
    links: [{ label: "Code", href: `${gh}/GIKI_RAG_CHATBOT` }],
  },
  {
    slug: "cardiodiagnosis",
    name: "CardioDiagnosis",
    kind: "Applied machine learning",
    summary: "Compares models that predict heart disease from patient data.",
    skills: ["Python", "Machine learning", "scikit-learn", "Data analysis"],
    problem: "When screening for heart disease, a missed case matters more than a false alarm.",
    solution: "Several classifiers compared on recall, accuracy and ROC AUC.",
    flow: ["Patient data", "Preprocessing", "Model comparison", "ROC and recall review"],
    details: ["Models include logistic regression, random forest and SVM.", "A study project, not a medical tool."],
    links: [{ label: "Code", href: `${gh}/CardioDiagnosis-ML-Project` }],
  },
];

export const skills = [...new Set(projects.flatMap((p) => p.skills))].map((name) => ({
  name,
  count: projects.filter((p) => p.skills.includes(name)).length,
})).sort((a, b) => b.count - a.count);
