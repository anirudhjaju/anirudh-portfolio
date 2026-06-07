export const profile = {
  name: "Anirudh Jaju",
  title: "Machine Learning Engineer | Data Science",
  subtitle: "Associate Software Engineer at Prolifics",
  location: "Hyderabad, India",
  bio: "Machine Learning and Data Science professional with 3+ years of experience developing AI-driven solutions across Machine Learning, Data Analytics, and Generative AI. Experienced in the end-to-end ML workflow — data collection, EDA, feature engineering, model development, evaluation, and insight generation.",
  email: "anirudhjaju001@gmail.com",
  phone: "+91 9014542043",
  avatar: "https://avatars.githubusercontent.com/u/92198260?v=4",
  rating: 5.0,
  reviewCount: 1,
  links: {
    github: "https://github.com/anirudhjaju",
    linkedin: "https://linkedin.com/in/anirudhjaju",
    freelancer: "https://www.freelancer.com/u/anirudhjaju001",
  },
  stats: {
    onTime: "100%",
    onBudget: "100%",
    acceptRate: "100%",
  },
};

export const skillCategories = [
  {
    category: "Languages & Core",
    skills: ["Python", "SQL"],
  },
  {
    category: "Machine Learning & AI",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Data Science",
      "Computer Vision",
      "Generative AI",
      "Large Language Models (LLMs)",
      "TensorFlow",
      "Keras",
    ],
  },
  {
    category: "Data & Analytics",
    skills: [
      "Data Analytics",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "PySpark",
      "Exploratory Data Analysis (EDA)",
      "Feature Engineering",
    ],
  },
  {
    category: "Cloud & Platforms",
    skills: [
      "Amazon SageMaker",
      "Databricks",
      "DynamoDB",
      "Google Colab",
      "Heroku",
    ],
  },
  {
    category: "Tools & Frameworks",
    skills: ["Flask", "Streamlit", "Cursor", "NLP", "Data Visualization"],
  },
];

export const projects = [
  {
    name: "Data Extraction & Analysis using NLP",
    description:
      "Scraped data from multiple sources and derived meaningful insights using NLP techniques and data visualization.",
    tech: ["Python", "NLP", "Visualization", "Jupyter"],
    url: "https://github.com/anirudhjaju/Data-Extraction_Analysis_using-NLP-and-Visualization",
    featured: true,
  },
  {
    name: "Salary Price Prediction",
    description:
      "Built a salary prediction model deployed on Heroku. Featured freelance portfolio project with 5.0 client rating.",
    tech: ["Python", "Machine Learning", "Flask", "Heroku"],
    url: "https://github.com/anirudhjaju/Heroku-salary",
    featured: true,
  },
  {
    name: "Used Car Price Prediction",
    description:
      "Predicted used car prices using various machine learning algorithms with comprehensive evaluation metrics.",
    tech: ["Python", "Scikit-learn", "Jupyter"],
    url: "https://github.com/anirudhjaju/User-car-Price-Prediction",
    featured: true,
  },
  {
    name: "Grid Search CV on Diabetes Dataset",
    description:
      "Applied hyperparameter tuning and Grid Search CV techniques to find the best algorithm for diabetes prediction.",
    tech: ["Python", "Grid Search", "Cross-Validation"],
    url: "https://github.com/anirudhjaju/Grid-Search-CV-on-Diabetes-dataset",
    featured: false,
  },
  {
    name: "Logistic Regression — HR Analytics",
    description:
      "Applied Logistic Regression on HR dataset achieving 78% accuracy for employee retention prediction.",
    tech: ["Python", "Logistic Regression", "Jupyter"],
    url: "https://github.com/anirudhjaju/Logistic-Regression",
    featured: false,
  },
  {
    name: "K-Means Clustering",
    description:
      "Implemented K-Means clustering with elbow method optimization and Seaborn visualizations.",
    tech: ["Python", "K-Means", "Seaborn"],
    url: "https://github.com/anirudhjaju/Kmean-Clustering-Algorithm",
    featured: false,
  },
  {
    name: "Decision Tree Algorithm",
    description:
      "Built and evaluated decision tree models with visualization of tree structure and performance metrics.",
    tech: ["Python", "Decision Trees", "Jupyter"],
    url: "https://github.com/anirudhjaju/Decision-Tree-Algorithm",
    featured: false,
  },
  {
    name: "Support Vector Machine",
    description:
      "Applied SVM on digit recognition dataset with accuracy measured via confusion matrix and score metrics.",
    tech: ["Python", "SVM", "Classification"],
    url: "https://github.com/anirudhjaju/Support-Vector-Machine",
    featured: false,
  },
  {
    name: "K-Nearest Neighbour",
    description:
      "Implemented KNN algorithm on user data for classification tasks with performance evaluation.",
    tech: ["Python", "KNN", "Classification"],
    url: "https://github.com/anirudhjaju/K-Nearest-Neighbour",
    featured: false,
  },
  {
    name: "Linear Regression",
    description:
      "Applied Linear Regression on diabetes load dataset for predictive modeling and analysis.",
    tech: ["Python", "Linear Regression", "Jupyter"],
    url: "https://github.com/anirudhjaju/Linear-Regression",
    featured: false,
  },
];

export const experience = [
  {
    role: "Associate Software Engineer",
    company: "Prolifics",
    period: "Jul 2023 — Present",
    location: "Hyderabad, India",
    description:
      "Working on data science projects involving Machine Learning, Computer Vision, Large Language Models, Neural Networks, and Databricks. Building predictive models, analyzing large datasets, and delivering ML solutions for business decision-making.",
  },
  {
    role: "AIML Intern",
    company: "Rosh IT Solutions",
    period: "Jan 2023 — May 2023",
    location: "Hyderabad, India",
    description:
      "Worked on various Machine Learning tasks including data preprocessing, model development, and evaluation across multiple datasets.",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "St. Martin's Engineering College · JNTU",
    period: "2019 — 2023",
    detail: "Successfully completed Bachelors of Technology.",
  },
  {
    degree: "Minor Degree in AI & Machine Learning",
    institution: "St. Martin's Engineering College",
    period: "2021 — 2023",
    detail: "Specialized minor in Artificial Intelligence and Machine Learning.",
  },
];

export const reviews = [
  {
    client: "Riya K.",
    rating: 5.0,
    project: "BERT-Powered CVSS v4.0 Scoring Prediction",
    text: "He is very good, very cooperative and provide excellent work.",
    tags: ["Machine Learning", "Deep Learning"],
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];
