function addPrescription() {
  const token = document.getElementById("token").value;
  const diagnosis = document.getElementById("diagnosis").value;
  const medicines = document.getElementById("medicines").value;
  const advice = document.getElementById("advice").value;

  if (!token || !diagnosis) {
    alert("Token and diagnosis are required");
    return;
  }

  db.collection("prescriptions").add({
    token: token,
    diagnosis: diagnosis,
    medicines: medicines,
    advice: advice,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  })
  .then(async () => {

    // Mark token as completed
    const tokenSnap = await db.collection("tokens")
      .where("token", "==", Number(token))
      .get();

    tokenSnap.forEach((doc) => {
      doc.ref.update({ status: "completed" });
    });

    // Logging
    const user = auth.currentUser;
    if (user) {
      await logAction(
        user.uid,
        "PRESCRIPTION_ADDED",
        "Prescription added for token " + token
      );
    }

    alert("Prescription saved successfully");
    window.location.href = "doctor-dashboard.html";
  })
  .catch((error) => {
    alert(error.message);
  });
}
