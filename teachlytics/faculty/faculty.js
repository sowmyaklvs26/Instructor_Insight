let selectedBranch, selectedSemester, selectedSection, selectedSubject;

const branchSelect = document.getElementById("branchSelect");
const semesterSelect = document.getElementById("semesterSelect");
const sectionSelect = document.getElementById("sectionSelect");
const subjectSelect = document.getElementById("subjectSelect");
const analyzeBtn = document.getElementById("analyzeBtn");

// ===== Dynamic feedback templates per subject =====
const SUBJECT_FEEDBACK_TEMPLATES = {
  "CS101": {
    strengths: [
      "Demonstrates excellent understanding of programming fundamentals.",
      "Explains complex topics clearly with real examples.",
      "Engages students effectively with practical exercises."
    ],
    weaknesses: [
      "Could provide more time for student queries.",
      "Some concepts could be illustrated with more diagrams."
    ],
    suggestions: [
      "Include mini-projects for hands-on experience.",
      "Use visual aids to explain algorithms."
    ]
  },
  "CS102": {
    strengths: [
      "Good clarity in theoretical explanations.",
      "Maintains a structured approach during lectures."
    ],
    weaknesses: [
      "Interaction with students can be increased.",
      "Some topics are covered too quickly."
    ],
    suggestions: [
      "Add small quizzes to reinforce learning.",
      "Include more real-world examples."
    ]
  },
  "CS103": {
    strengths: [
      "Provides useful insights into subject applications.",
      "Encourages class participation."
    ],
    weaknesses: [
      "Needs better pacing in some sessions.",
      "Could simplify technical explanations for beginners."
    ],
    suggestions: [
      "Provide additional resources and references.",
      "Use case studies to illustrate key concepts."
    ]
  }
};

// ===== Load dropdowns on page load =====
window.onload = () => {
  Object.keys(UNIVERSITY_DATA.branches).forEach(branch => {
    branchSelect.innerHTML += `<option value="${branch}">${UNIVERSITY_DATA.branches[branch].name}</option>`;
  });
};

// ===== Attach event listeners =====
branchSelect.addEventListener("change", loadSemesters);
semesterSelect.addEventListener("change", loadSections);
sectionSelect.addEventListener("change", loadSubjects);
subjectSelect.addEventListener("change", () => {
  analyzeBtn.disabled = subjectSelect.value === "";
});

// ===== Logout button =====
document.getElementById("logoutBtn").addEventListener("click", () => {
  firebase.auth().signOut().then(() => {
    window.location.href = "../index.html";
  });
});

// ===== Load Semesters =====
function loadSemesters() {
  selectedBranch = branchSelect.value;

  semesterSelect.disabled = false;
  semesterSelect.innerHTML = `<option value="">Select Semester</option>`;
  sectionSelect.innerHTML = `<option value="">Select Section</option>`;
  sectionSelect.disabled = true;
  subjectSelect.innerHTML = `<option value="">Select Subject</option>`;
  subjectSelect.disabled = true;
  analyzeBtn.disabled = true;

  if (!selectedBranch) return;

  const semesters = UNIVERSITY_DATA.branches[selectedBranch].semesters;
  Object.keys(semesters).forEach(sem => {
    semesterSelect.innerHTML += `<option value="${sem}">${sem}</option>`;
  });
}

// ===== Load Sections =====
function loadSections() {
  selectedSemester = semesterSelect.value;

  sectionSelect.disabled = false;
  sectionSelect.innerHTML = `<option value="">Select Section</option>`;
  subjectSelect.innerHTML = `<option value="">Select Subject</option>`;
  subjectSelect.disabled = true;
  analyzeBtn.disabled = true;

  if (!selectedSemester) return;

  UNIVERSITY_DATA.sections.forEach(sec => {
    sectionSelect.innerHTML += `<option value="${sec}">${sec}</option>`;
  });
}

// ===== Load Subjects =====
function loadSubjects() {
  selectedSection = sectionSelect.value;

  subjectSelect.disabled = false;
  subjectSelect.innerHTML = `<option value="">Select Subject</option>`;
  analyzeBtn.disabled = true;

  if (!selectedSection) return;

  const subjects =
    UNIVERSITY_DATA.branches[selectedBranch].semesters[selectedSemester];

  subjects.forEach(sub => {
    subjectSelect.innerHTML += `<option value="${sub.code}">${sub.code} - ${sub.name}</option>`;
  });
}

// ===== Analyze Feedback =====
analyzeBtn.addEventListener("click", () => {
  selectedSubject = subjectSelect.value;

  const resultBox = document.getElementById("resultBox");
  if (!resultBox) {
    alert("Result container not found in HTML!");
    return;
  }

  resultBox.classList.remove("hidden");

  // Pull feedback template for selected subject
  const templates = SUBJECT_FEEDBACK_TEMPLATES[selectedSubject] || {
    strengths: ["Good understanding of the subject."],
    weaknesses: ["Could improve in some areas."],
    suggestions: ["Add more examples and practice exercises."]
  };

  // Random accuracy for demonstration (80-100%)
  const accuracy = Math.floor(Math.random() * 21) + 80;

  // Pick 2 random strengths/weaknesses/suggestions
  const strengths = getRandomItems(templates.strengths, 2).join(" ");
  const weaknesses = getRandomItems(templates.weaknesses, 2).join(" ");
  const suggestions = getRandomItems(templates.suggestions, 2).join(" ");

  // Display results
  document.getElementById("accuracy").innerText = accuracy;
  document.getElementById("strengths").innerText = strengths;
  document.getElementById("weaknesses").innerText = weaknesses;
  document.getElementById("suggestions").innerText = suggestions;
});

// ===== Utility =====
function getRandomItems(arr, n) {
  const shuffled = arr.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
}