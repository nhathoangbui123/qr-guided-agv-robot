// Copy this file to "firebase.js" and fill in your own values.
// "firebase.js" is ignored by Git.
var firebaseConfig = {
    apiKey: "your-firebase-api-key",
    authDomain: "your-project.firebaseapp.com",
    databaseURL: "https://your-project-default-rtdb.firebaseio.com",
    projectId: "your-project",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "your-sender-id",
    appId: "your-app-id",
    measurementId: "your-measurement-id"
};
firebase.initializeApp(firebaseConfig);
firebase.analytics();
