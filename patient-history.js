const historyList = document.getElementById("historyList");

db.collection("prescriptions")
  .onSnapshot((snapshot) => {

    historyList.innerHTML = "";

    if (snapshot.empty) {
      historyList.innerHTML = "<p>No history available</p>";
      return;
    }

    snapshot.forEach((doc) => {
      const data = doc.data();

      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h2>Token: ${data.token}</h2>
        <p><b>Diagnosis:</b> ${data.diagnosis}</p>
        <p><b>Medicines:</b> ${data.medicines}</p>
        <p><b>Advice:</b> ${data.advice}</p>
      `;

      historyList.appendChild(card);
    });
  });
