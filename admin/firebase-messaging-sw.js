importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-messaging.js');

firebase.initializeApp({
    apiKey: "AIzaSyBPdWGqyloFqafk57_8RkJOqsVDhg2DGiQ",
    authDomain: "chikucherry.firebaseapp.com",
    projectId: "chikucherry",
    storageBucket: "chikucherry.firebasestorage.app",
    messagingSenderId: "102126111701",
    appId: "1:102126111701:web:766a62e6579f55d74ccb5c",
    measurementId: "G-X4H6PXB022"
});

const messaging = firebase.messaging();
messaging.setBackgroundMessageHandler(function (payload) {
    return self.registration.showNotification(payload.data.title, {
        body: payload.data.body ? payload.data.body : '',
        icon: payload.data.icon ? payload.data.icon : ''
    });
});