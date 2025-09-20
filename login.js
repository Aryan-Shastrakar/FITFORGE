document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const extraInfoDiv = document.getElementById('extraInfo');
  const saveInfoBtn = document.getElementById('saveInfoBtn');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); // prevent page freeze
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username && password) {
      localStorage.setItem('username', username);
      localStorage.setItem('isLoggedIn', 'true');

      // Show height & weight input
      loginForm.style.display = 'none';
      extraInfoDiv.style.display = 'block';
    } else {
      alert('Please enter both username and password.');
    }
  });

  saveInfoBtn.addEventListener('click', () => {
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;

    if (height && weight) {
      localStorage.setItem('height', height);
      localStorage.setItem('weight', weight);

      // Redirect to main page (your dashboard.html is index.html)
      window.location.href = 'index.html'; // <-- change this to your main page
    } else {
      alert('Please provide both height and weight.');
    }
  });
});
