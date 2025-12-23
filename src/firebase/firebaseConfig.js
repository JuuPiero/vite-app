// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDT7TNXfwNsi8Foc-2W2jwy7pIfZt0TEPQ",
    authDomain: "fir-basic-37f89.firebaseapp.com",
    projectId: "fir-basic-37f89",
    storageBucket: "fir-basic-37f89.firebasestorage.app",
    messagingSenderId: "42141645972",
    appId: "1:42141645972:web:2badca7ac41e9ed9370881",
    measurementId: "G-F9F0GV5QSE"
};
// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const analytics = getAnalytics(firebaseApp);

export default firebaseApp;