// Welcome alert on load
window.addEventListener('load', () => {
  alert('Welcome to the site!');
});

// Click Me button logic
const changeBtn = document.getElementById('changeTextBtn');
const infoCard = document.getElementById('infoCard');

changeBtn.addEventListener('click', () => {
  infoCard.querySelector('p').textContent = 'You changed the content!';
  infoCard.classList.toggle('highlight');
});

// Form validation
const form = document.getElementById('myForm');
form.addEventListener('submit', (e) => {
  const input = document.getElementById('username');
  if (input.value.trim() === '') {
    alert('Name is required!');
    e.preventDefault();
  }
});

// Array and loop example
const colors = ['red', 'blue', 'green'];
colors.forEach(color => console.log(`Color: ${color}`));
