importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyChl8d8E0BgiqcQ3hQZeXPxe-FtGK2baEo",
  authDomain: "hospital-complaint-management.firebaseapp.com",
  projectId: "hospital-complaint-management",
  storageBucket: "hospital-complaint-management.firebasestorage.app",
  messagingSenderId: "478596493708",
  appId: "1:478596493708:web:fa28613c5850042d8526a9",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/logo.png',
    badge: '/logo.png',
    data: payload.data,
    // Keep notification visible until user interacts with it
    requireInteraction: true,
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification click — open/focus the app
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }
      return clients.openWindow('/');
    })
  );
});
