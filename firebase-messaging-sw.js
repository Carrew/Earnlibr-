importScripts('./pwa/offline-worker.js');
importScripts('https://www.gstatic.com/firebasejs/12.6.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.6.0/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyBij6NW_NrXInsOPvNtUokteU5i7OxjwVU',
  authDomain: 'earnlibr.firebaseapp.com',
  projectId: 'earnlibr',
  messagingSenderId: '372090987790',
  appId: '1:372090987790:web:ad3a45523f89fa1192a35f'
});
firebase.messaging();
