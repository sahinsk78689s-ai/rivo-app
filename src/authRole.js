import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase.js";

export async function loginAndCheckRole(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const uid = credential.user.uid;
  const userRef = doc(db, "users", uid);
  const snap = await getDoc(userRef);

  const data = snap.exists() ? snap.data() : {};
  return {
    uid,
    email: credential.user.email,
    role: data.role || "user",
    memberId: data.memberId || null,
    isOwner: data.role === "owner"
  };
}

export async function logoutUser() {
  await signOut(auth);
}
