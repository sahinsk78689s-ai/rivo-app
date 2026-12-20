<script type="module">
  import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
  import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
  } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
  import {
    getFirestore,
    doc,
    getDoc,
    collection,
    query,
    orderBy,
    onSnapshot
  } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "rivo-a31c6.firebaseapp.com",
    projectId: "rivo-a31c6",
    storageBucket: "rivo-a31c6.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  };

  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  const authError = document.getElementById("auth-error");
  const loginBtn = document.getElementById("login-btn");

  loginBtn.addEventListener("click", async () => {
    authError.textContent = "Signing in...";
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      authError.textContent = "";
    } catch (err) {
      authError.textContent = `${err.code || "Error"}: ${err.message}`;
    }
  });

  document.getElementById("logout-btn").addEventListener("click", () => signOut(auth));

  onAuthStateChanged(auth, async (user) => {
    const authScreen = document.getElementById("auth-screen");
    const appScreen = document.getElementById("app-screen");
    const bottomNav = document.getElementById("bottom-nav");
    const logoutBtn = document.getElementById("logout-btn");
    const rolePill = document.getElementById("role-pill");

    if (!user) {
      authScreen.classList.remove("hidden");
      appScreen.classList.add("hidden");
      bottomNav.classList.add("hidden");
      logoutBtn.classList.add("hidden");
      rolePill.classList.add("hidden");
      return;
    }

    authScreen.classList.add("hidden");
    appScreen.classList.remove("hidden");
    bottomNav.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");
    rolePill.classList.remove("hidden");

    document.getElementById("profile-email").textContent = user.email;
    document.getElementById("profile-avatar").textContent = (user.email?.[0] || "R").toUpperCase();

    let role = "user";
    try {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists() && snap.data().role) role = snap.data().role;
    } catch (e) {
      console.warn("Role read failed:", e);
    }

    rolePill.textContent = role;
    document.getElementById("profile-role").textContent = `Role: ${role}`;
    document.getElementById("owner-panel").classList.toggle("hidden", role !== "owner");
  });
</script>
