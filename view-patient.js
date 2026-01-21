const patientList = document.getElementById("patientList");

db.collection("tokens")
  .where("status", "==", "waiting")
  .onSnapshot((snapshot) => {

    patientList.innerHTML = "";

    if (snapshot.empty) {
      patientList.innerHTML = "<p>No patients in waiting queue</p>";
      return;
    }

    snapshot.forEach((doc) => {
      const data = doc.data();

      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h2>Token No: ${data.token}</h2>
        <p>Status: ${data.status}</p>
      `;

      patientList.appendChild(card);
    });
  });
