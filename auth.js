function loginUser(email, password, expectedRole) {
  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      const userId = user.uid;

      db.collection("users").doc(userId).get()
        .then((doc) => {
          if (!doc.exists) {
            alert("User record not found");
            auth.signOut();
            return;
          }

          const role = doc.data().role;

          // 🔒 ROLE CHECK
          if (role !== expectedRole) {
            alert("Access denied: You are not authorized for this role.");
            auth.signOut();
            return;
          }

          // ✅ Correct role
          logAction(userId, "LOGIN", `Login as ${role}`);

          if (role === "doctor") {
            window.location.href = "doctor-dashboard.html";
          } else if (role === "receptionist") {
            window.location.href = "receptionist-dashboard.html";
          }
        });
    })
    .catch((error) => {
      alert(error.message);
    });
}

function logoutUser() {
  auth.signOut()
    .then(() => {
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert(error.message);
    });
}

