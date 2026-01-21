function generateBill() {
  const token = document.getElementById("token").value;
  const consultation = Number(document.getElementById("consultation").value);
  const medicine = Number(document.getElementById("medicine").value);

  if (!token || consultation <= 0 || medicine < 0) {
    alert("Please enter valid bill details");
    return;
  }

  const total = consultation + medicine;

  db.collection("bills").add({
    token: Number(token),
    consultationFee: consultation,
    medicineCharge: medicine,
    totalAmount: total,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  })
  .then(async () => {

    const user = auth.currentUser;
    if (user) {
      await logAction(
        user.uid,
        "BILL_GENERATED",
        "Bill generated for token " + token + " amount " + total
      );
    }

    alert(
      "Bill Generated Successfully\n\n" +
      "Consultation: ₹" + consultation + "\n" +
      "Medicine: ₹" + medicine + "\n" +
      "Total: ₹" + total
    );

    window.location.href = "receptionist-dashboard.html";
  })
  .catch((error) => {
    alert(error.message);
  });
}
