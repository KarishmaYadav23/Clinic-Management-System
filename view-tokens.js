const tokenList = document.getElementById("tokenList");

db.collection("tokens")
  .onSnapshot((snapshot) => {

    tokenList.innerHTML = "";

    if (snapshot.empty) {
      tokenList.innerHTML = "<p>No tokens found</p>";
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

      tokenList.appendChild(card);
    });
  });
