let selectedBranch, selectedSemester, selectedSection;
let completedSubjects = [];
let currentSubject = null;

/* Load branches */
const branchSelect = document.getElementById("branchSelect");
const semesterSelect = document.getElementById("semesterSelect");
const sectionSelect = document.getElementById("sectionSelect");

for (let b in UNIVERSITY_DATA.branches) {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = UNIVERSITY_DATA.branches[b].name;
    branchSelect.appendChild(opt);
}

branchSelect.onchange = () => {
    selectedBranch = branchSelect.value;
    showStep("semester");
    semesterSelect.innerHTML = `<option value="">Select Semester</option>`;

    Object.keys(UNIVERSITY_DATA.branches[selectedBranch].semesters)
        .forEach(sem => {
            const opt = document.createElement("option");
            opt.value = sem;
            opt.textContent = sem;
            semesterSelect.appendChild(opt);
        });
};

semesterSelect.onchange = () => {
    selectedSemester = semesterSelect.value;
    showStep("section");

    sectionSelect.innerHTML = `<option value="">Select Section</option>`;
    UNIVERSITY_DATA.sections.forEach(sec => {
        const opt = document.createElement("option");
        opt.value = sec;
        opt.textContent = sec;
        sectionSelect.appendChild(opt);
    });
};

sectionSelect.onchange = () => {
    selectedSection = sectionSelect.value;
    showSubjects();
};

/* SUBJECT SELECTION */
function showSubjects() {
    showStep("subject");
    const subjectList = document.getElementById("subjectList");
    subjectList.innerHTML = "";

    const subjects =
        UNIVERSITY_DATA.branches[selectedBranch].semesters[selectedSemester];

    subjects.forEach(sub => {
        if (completedSubjects.includes(sub.code)) return;

        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<h3>${sub.code}</h3><p>${sub.name}</p>`;
        card.onclick = () => {
            currentSubject = sub;
            loadFeedbackForm();
        };
        subjectList.appendChild(card);
    });

    if (subjectList.children.length === 0) {
        showStep("complete");
    }
}

/* FEEDBACK FORM */
function loadFeedbackForm() {
    showStep("feedback");
    const form = document.getElementById("feedbackForm");
    form.innerHTML = "";

    UNIVERSITY_DATA.feedbackCriteria.forEach(c => {
        const div = document.createElement("div");
        div.innerHTML = `
            <p><strong>${c.label}</strong></p>
            <select data-id="${c.id}">
                ${UNIVERSITY_DATA.ratingScale.map(r =>
                    `<option value="${r.value}">${r.label}</option>`
                ).join("")}
            </select>
        `;
        form.appendChild(div);
    });
}

/* SUBMIT */
function submitFeedback() {
    completedSubjects.push(currentSubject.code);
    currentSubject = null;
    showSubjects();
}

/* STEP HANDLER */
function showStep(step) {
    document.querySelectorAll(".step").forEach(s => s.classList.add("hidden"));
    document.getElementById(`step-${step}`).classList.remove("hidden");
}

function goToLogin() {
    window.location.href = "../index.html";
}
