// ==============================
// Smart Fridge - Auth Controller
// Handles Sign Up and Login using localStorage
// ==============================

// Sign Up Logic
if (document.getElementById('signupForm')) {
  document.getElementById('signupForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('newPassword').value.trim();

    if (!name || !email || !password) {
      alert('Please fill in all fields.');
      return;
    }

    const user = { name, email, password };

    // Save user to localStorage
    localStorage.setItem('smartFridgeUser', JSON.stringify(user));

    alert('🎉 Account created successfully! Please log in.');
    window.location.href = 'login.html';
  });
}

// Login Logic
if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    const storedUser = JSON.parse(localStorage.getItem('smartFridgeUser'));

    if (!storedUser) {
      alert('⚠️ No account found. Please sign up first.');
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      alert(`✅ Welcome back, ${storedUser.name}!`);
      window.location.href = 'dashboard.html';
    } else {
      alert('❌ Invalid credentials. Please try again.');
    }
  });
}
