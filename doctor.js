const patientList = document.getElementById("patientList");

db.collection("tokens")
  .where("status", "==", "waiting")
  .orderBy("createdAt")
  .onSnapshot((snapshot) => {
    patientList.innerHTML = "";

    snapshot.forEach((doc) => {
      const data = doc.data();

      db.collection("patients").doc(data.patientId).get()
        .then((patientDoc) => {
          const p = patientDoc.data();

          patientList.innerHTML += `
            <div class="card">
              <h2>Token: ${data.token}</h2>
              <p>Name: ${p.name}</p>
              <p>Age: ${p.age}</p>
              <p>Gender: ${p.gender}</p>

              <a href="add-prescription.html?pid=${data.patientId}&token=${data.token}">
                <button>Add Prescription</button>
              </a>
            </div>
          `;
        });
    });
  });
