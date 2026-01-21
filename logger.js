function logAction(userId, action, description) {
  return db.collection("logs").add({
    userId: userId,
    action: action,
    description: description,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  });
}
