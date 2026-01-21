function addPatient() {
  const name = document.getElementById("pname").value;
  const age = document.getElementById("age").value;
  const gender = document.getElementById("gender").value;
  const contact = document.getElementById("contact").value;

  if (!name || !age || !contact) {
    alert("Please fill all fields");
    return;
  }

  // Auto token generation (timestamp based)
  const tokenNumber = Date.now();

  db.collection("patients").add({
    name: name,
    age: age,
    gender: gender,
    contact: contact,
    token: tokenNumber,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  })
  .then(async (docRef) => {

  await db.collection("tokens").add({
    patientId: docRef.id,
    token: tokenNumber,
    status: "waiting",
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });

  const user = auth.currentUser;

  if (user) {
    await logAction(
      user.uid,
      "PATIENT_ADDED",
      "Patient added with token " + tokenNumber
    );

    await logAction(
      user.uid,
      "TOKEN_GENERATED",
      "Token generated " + tokenNumber
    );
  }

  alert("Patient added successfully!\nToken No: " + tokenNumber);
  window.location.href = "receptionist-dashboard.html";
})


}
