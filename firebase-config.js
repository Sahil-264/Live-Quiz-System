// ============================================================
//  STEP 1: Replace these values with YOUR Firebase project
//  Go to: https://console.firebase.google.com
//  Create project → Add Web App → Copy config below
// ============================================================
const firebaseConfig = {
  apiKey: "AIzaSyDpeTs-i0DuXk0HFX9WTGgSGZC0aBiEzT4",
  authDomain: "live-quiz-system-2828b.firebaseapp.com",
  databaseURL: "https://live-quiz-system-2828b-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "live-quiz-system-2828b",
  storageBucket: "live-quiz-system-2828b.firebasestorage.app",
  messagingSenderId: "521740965133",
  appId: "1:521740965133:web:afcdfc4c3846acfbc8cc44",
  measurementId: "G-W66TKPCJ49"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ============================================================
//  HELPER UTILITIES
// ============================================================
const Utils = {
  // Generate a unique quiz code (6 chars)
  generateCode: () => Math.random().toString(36).substring(2, 8).toUpperCase(),

  // Format time as MM:SS
  formatTime: (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  },

  // Get quiz code from URL param
  getQuizCode: () => new URLSearchParams(window.location.search).get('code'),

  // Save to sessionStorage
  save: (key, val) => sessionStorage.setItem(key, JSON.stringify(val)),
  load: (key) => { try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; } },

  // Toast notification
  toast: (msg, type = 'info') => {
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 3000);
  }
};
