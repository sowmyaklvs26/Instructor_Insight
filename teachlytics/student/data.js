// data.js - Complete academic structure for EduInsight

const UNIVERSITY_DATA = {

  // ===== BRANCH → SEMESTER → SUBJECT STRUCTURE =====
  branches: {
    CSE: {
      name: "Computer Science Engineering",
      semesters: {
        "Semester 1": [
          { code: "LA&C", name: "Linear Algebra & Calculus" },
          { code: "IP", name: "Introduction to Programming" },
          { code: "EP", name: "Engineering Physics" },
          { code: "BCME", name: "Basic Civil & Mechanical Engineering" },
          { code: "CE", name: "Communicative English" }
        ],
        "Semester 2": [
          { code: "DEVC", name: "Differential Equations & Vector Calculus" },
          { code: "EC", name: "Engineering Chemistry" },
          { code: "EG", name: "Engineering Graphics" },
          { code: "BEEE", name: "Basic Electrical & Electronics Engineering" },
          { code: "DS", name: "Data Structures" }
        ],
        "Semester 3": [
          { code: "JAVA", name: "Object Oriented Programming with Java" },
          { code: "ADSAA", name: "Advanced Data Structures & Algorithm Analysis" },
          { code: "DLCO", name: "Digital Logic & Computer Organization" },
          { code: "UHV", name: "Universal Human Values" },
          { code: "DMGT", name: "Discrete Mathematics & Graph Theory" }
        ],
        "Semester 4": [
          { code: "DBMS", name: "Database Management Systems" },
          { code: "MEFA", name: "Managerial Economics & Financial Analysis" },
          { code: "OS", name: "Operating Systems" },
          { code: "SE", name: "Software Engineering" },
          { code: "P&S", name: "Probability & Statistics" }
        ]
      }
    },

    ECE: {
      name: "Electronics & Communication Engineering",
      semesters: {
        "Semester 1": [
          { code: "M1", name: "Engineering Mathematics" },
          { code: "EP", name: "Engineering Physics" },
          { code: "CE", name: "Communicative English" }
        ],
        "Semester 2": [
          { code: "EDC", name: "Electronic Devices & Circuits" },
          { code: "SS", name: "Signals & Systems" },
          { code: "BEEE", name: "Basic Electrical Engineering" }
        ]
      }
    },

    MECH: {
      name: "Mechanical Engineering",
      semesters: {
        "Semester 1": [
          { code: "M1", name: "Engineering Mathematics" },
          { code: "EP", name: "Engineering Physics" }
        ],
        "Semester 2": [
          { code: "EM", name: "Engineering Mechanics" },
          { code: "MT", name: "Manufacturing Technology" }
        ]
      }
    },

    AIML: {
      name: "Artificial Intelligence & Machine Learning",
      semesters: {
        "Semester 1": [
          { code: "LA", name: "Linear Algebra" },
          { code: "PY", name: "Python Programming" }
        ],
        "Semester 2": [
          { code: "ML", name: "Machine Learning" },
          { code: "DS", name: "Data Science Fundamentals" }
        ]
      }
    },

    AIDS: {
      name: "Artificial Intelligence & Data Science",
      semesters: {
        "Semester 1": [
          { code: "LA", name: "Linear Algebra" },
          { code: "PY", name: "Python Programming" }
        ],
        "Semester 2": [
          { code: "DS", name: "Data Science" },
          { code: "BD", name: "Big Data Analytics" }
        ]
      }
    }
  },

  // ===== SECTIONS =====
  sections: ["Section A", "Section B", "Section C", "Section D"],

  // ===== STUDENT ENROLLMENT (EXAMPLE) =====
  studentEnrollment: {
    "student@university.edu": [
      { branch: "CSE", semester: "Semester 4", subject: "DBMS", section: "Section A" },
      { branch: "CSE", semester: "Semester 4", subject: "OS", section: "Section B" }
    ]
  },

  // ===== FEEDBACK CRITERIA =====
  feedbackCriteria: [
    { id: "clarity", label: "Clarity of Explanation", description: "How clearly concepts are explained" },
    { id: "preparation", label: "Class Preparation", description: "Faculty preparation level" },
    { id: "punctuality", label: "Punctuality", description: "Timeliness of classes" },
    { id: "material", label: "Study Material Quality", description: "Quality of study materials" },
    { id: "assignments", label: "Assignment Relevance", description: "Relevance of assignments" },
    { id: "support", label: "Faculty Support", description: "Doubt clarification support" },
    { id: "interaction", label: "Student Interaction", description: "Encouragement of interaction" },
    { id: "practical", label: "Practical Application", description: "Real-world applications" }
  ],

  // ===== RATING SCALE =====
  ratingScale: [
    { value: 5, label: "Excellent", emoji: "⭐⭐⭐⭐⭐" },
    { value: 4, label: "Very Good", emoji: "⭐⭐⭐⭐" },
    { value: 3, label: "Good", emoji: "⭐⭐⭐" },
    { value: 2, label: "Fair", emoji: "⭐⭐" },
    { value: 1, label: "Needs Improvement", emoji: "⭐" }
  ]
};

// Make accessible globally
window.UNIVERSITY_DATA = UNIVERSITY_DATA;