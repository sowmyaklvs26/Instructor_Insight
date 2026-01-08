import { auth } from "./firebase.js";
import { GoogleAuthProvider, signInWithPopup, signOut } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

/* Separate providers for Faculty and Student */
const facultyProvider = new GoogleAuthProvider();
const studentProvider = new GoogleAuthProvider();

/* Faculty Login */
async function facultyLogin() {
    try {
        document.querySelectorAll(".google-btn").forEach(btn => btn.disabled = true);

        const result = await signInWithPopup(auth, facultyProvider);
        const user = result.user;

        console.log("Faculty login:", user.email);

        // ✅ Restrict to college email
        if (!user.email.endsWith("@svecw.edu.in")) {
            alert("Only college email (@svecw.edu.in) allowed for Faculty login!");
            await signOut(auth);
            return;
        }

        window.location.href = "faculty/faculty-dashboard.html";

    } catch (error) {
        console.error(error);
        alert(error.message);
    } finally {
        document.querySelectorAll(".google-btn").forEach(btn => btn.disabled = false);
    }
}

/* Student Login */
async function studentLogin() {
    try {
        document.querySelectorAll(".google-btn").forEach(btn => btn.disabled = true);

        const result = await signInWithPopup(auth, studentProvider);
        const user = result.user;

        console.log("Student login:", user.email);

        // ✅ Restrict to college email
        if (!user.email.endsWith("@svecw.edu.in")) {
            alert("Only college email (@svecw.edu.in) allowed for Student login!");
            await signOut(auth);
            return;
        }

       window.location.href = "student/student-dashboard.html";


    } catch (error) {
        console.error(error);
        alert(error.message);
    } finally {
        document.querySelectorAll(".google-btn").forEach(btn => btn.disabled = false);
    }
}

/* Attach to window for HTML buttons */
window.facultyLogin = facultyLogin;
window.studentLogin = studentLogin;
