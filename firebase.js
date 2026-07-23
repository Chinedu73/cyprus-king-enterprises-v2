import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


const firebaseConfig = {

apiKey: "AIzaSyBK0Omq_XYhGrRDcal3U8atADLgcNB1n50",

authDomain: "cyprus-king-enterprises.firebaseapp.com",

databaseURL: "https://cyprus-king-enterprises-default-rtdb.firebaseio.com",

projectId: "cyprus-king-enterprises",

storageBucket: "cyprus-king-enterprises.firebasestorage.app",

messagingSenderId: "590851957462",

appId: "1:590851957462:web:ece608d32e7e8a77965f77"

};


const app = initializeApp(firebaseConfig);


const database = getDatabase(app);


export { database };