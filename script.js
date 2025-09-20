let selectedYoga = '';
let selectedDiet = '';

// Show Yoga options
document.getElementById('yogaBtn').addEventListener('click', () => {
  document.getElementById('yogaOptions').style.display = 'block';
  document.getElementById('dietBtn').style.display = 'block';
});

// Yoga selection
function selectYoga(option) {
  selectedYoga = option;
  document.getElementById('selectedYoga').innerText = `Yoga: ${option}`;
}

// Diet selection
document.getElementById('dietBtn').addEventListener('click', () => {
  document.getElementById('dietOptions').style.display = 'block';
});

function selectDiet(option) {
  selectedDiet = option;
  document.getElementById('selectedDiet').innerText = `Diet: ${option}`;
}

// Generate final recommendation
document.getElementById('getResultBtn').addEventListener('click', () => {
  const recommendationBox = document.getElementById('recommendation');
  
  if (!selectedYoga || !selectedDiet) {
    recommendationBox.innerHTML = `<p style="color:red;">Please select both Yoga and Diet options.</p>`;
  } else {
    let yogaPlan = "";
    let dietPlan = "";

    // Yoga suggestions
    switch(selectedYoga) {
      case 'Leg': yogaPlan = "Do Mountain Pose, Warrior Pose, and Tree Pose daily."; break;
      case 'Arm': yogaPlan = "Try Plank Pose, Downward Dog, and Chaturanga."; break;
      case 'Back': yogaPlan = "Practice Cobra Pose, Cat-Cow Pose, and Bridge Pose."; break;
      case 'Head': yogaPlan = "Meditation and Breathing exercises are recommended."; break;
      case 'Muscle': yogaPlan = "Sun Salutations and Power Yoga will help build strength."; break;
      case 'Knees': yogaPlan = "Gentle yoga like Child's Pose and Butterfly Pose is ideal."; break;
    }

    // Diet suggestions
    if (selectedDiet === 'Veg') {
      dietPlan = "Eat green vegetables, pulses, and fruits. Avoid junk food and excess sugar.";
    } else if (selectedDiet === 'Non-Veg') {
      dietPlan = "Include lean meats like chicken and fish. Avoid fried foods and sugary drinks.";
    }

    recommendationBox.innerHTML = `
      <p><strong>Recommended Yoga:</strong> ${yogaPlan}</p>
      <p><strong>Diet Advice:</strong> ${dietPlan}</p>
    `;
  }

  document.getElementById('resultBox').style.display = 'block';
});

// Profile popup
const profileBtn = document.querySelector('.profile-btn');
const profilePopup = document.getElementById('profilePopup');
const closePopup = document.getElementById('closePopup');
const logoutBtn = document.getElementById('logoutBtn');

profileBtn.addEventListener('click', () => {
  profilePopup.style.display = 'flex';

  document.getElementById('profileName').innerText = `Name: ${localStorage.getItem('username')}`;
  document.getElementById('profileHeight').innerText = `Height: ${localStorage.getItem('height')} cm`;
  document.getElementById('profileWeight').innerText = `Weight: ${localStorage.getItem('weight')} kg`;
});

closePopup.addEventListener('click', () => {
  profilePopup.style.display = 'none';
});

logoutBtn.addEventListener('click', () => {
  localStorage.clear();
  window.location.href = 'login.html';
});
