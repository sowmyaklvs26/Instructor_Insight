
import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("feedbackForm");

// Dynamically render the feedback form
function renderFeedbackForm() {
  if (!window.UNIVERSITY_DATA) {
    console.error("UNIVERSITY_DATA not found!");
    return;
  }

  // Render each feedback question
  UNIVERSITY_DATA.feedbackCriteria.forEach((c, index) => {
    const div = document.createElement("div");
    div.className = "question-card";
    div.innerHTML = `
      <label>${c.label}</label>
      <select required>
        ${UNIVERSITY_DATA.ratingScale.map(r =>
          `<option value="${r.value}">${r.emoji} ${r.label}</option>`
        ).join("")}
      </select>
    `;
    form.appendChild(div);
  });

  // Optional description box
  const descDiv = document.createElement("div");
  descDiv.className = "question-card";
  descDiv.innerHTML = `
    <label>Additional Comments (Optional):</label>
    <textarea id="feedbackDescription" rows="4" placeholder="Write your comments here..."></textarea>
  `;
  form.appendChild(descDiv);

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Submit Feedback";
  form.appendChild(submitBtn);
}

// Handle form submission
async function submitFeedback(event) {
  event.preventDefault();

  const feedbackData = [];
  document.querySelectorAll("select").forEach((select, index) => {
    feedbackData.push({
      question: UNIVERSITY_DATA.feedbackCriteria[index].label,
      rating: select.value
    });
  });

  const description = document.getElementById("feedbackDescription")?.value || "";

  try {
    // 1️⃣ Save feedback to Firebase
    const docRef = await addDoc(collection(db, "feedback"), {
      feedback: feedbackData,
      description: description,
      createdAt: serverTimestamp()
    });

    // 2️⃣ Send feedback to backend (Gemini AI)
    const response = await fetch("http://localhost:3000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feedback: feedbackData, description })
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const result = await response.json();

    if (result.error) {
      throw new Error(result.error);
    }

    // 3️⃣ Save AI analysis to Firebase
    await addDoc(collection(db, "ai_analysis"), {
      feedbackId: docRef.id,
      analysis: result.analysis,
      createdAt: serverTimestamp()
    });

    alert("Feedback submitted & analyzed successfully!");
    form.reset();

  } catch (err) {
    console.error(err);
    alert("Error submitting feedback: " + err.message);
  }
}

// Expose to HTML
window.submitFeedback = submitFeedback;
window.renderFeedbackForm = renderFeedbackForm;

// Render form on page load
document.addEventListener("DOMContentLoaded", renderFeedbackForm);
