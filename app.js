// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Example: add a visitor
db.collection("visitors").add({
  name: "Charles",
  time: new Date()
}).then(() => {
  console.log("✅ Visitor added");
});
