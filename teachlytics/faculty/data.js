// data.js - Academic structure for Instructor Insight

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

  // ===== SECTIONS (COMMON FOR ALL) =====
  sections: ["Section A", "Section B", "Section C", "Section D"],

  // ===== FACULTY VIEW =====
  facultyAccess: {
    description: "All faculty can access all branches, semesters, sections and subjects"
  }
};


// Make globally accessible
window.UNIVERSITY_DATA = UNIVERSITY_DATA;
