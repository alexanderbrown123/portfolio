const projects   = document.querySelectorAll('.project-item');
const filterBtns = document.querySelectorAll('[data-filter]');
const searchBox  = document.getElementById('projectSearch');
const countText  = document.getElementById('resultCount');
const noResults  = document.getElementById('noResults');
const resetBtn   = document.getElementById('resetFilters');
let category = 'all';

function updateProjects() {
  const query = searchBox.value.trim().toLowerCase();
  let shown = 0;

  projects.forEach(function (card) {
    const matchesCategory = category === 'all' || card.dataset.category === category;
    const matchesText = card.dataset.search.includes(query);
    const visible = matchesCategory && matchesText;
    card.classList.toggle('d-none', !visible);   // hide if it doesn't match
    if (visible) shown++;
  });

  countText.textContent = 'Showing ' + shown + ' of ' + projects.length + ' projects';
  noResults.classList.toggle('d-none', shown > 0);   // show "No projects" when 0
}

// Filter buttons: highlight the clicked one, then update
filterBtns.forEach(function (button) {
  button.addEventListener('click', function () {
    filterBtns.forEach(function (b) {
      b.classList.replace('btn-primary', 'btn-outline-primary');
    });
    button.classList.replace('btn-outline-primary', 'btn-primary');
    category = button.dataset.filter;
    updateProjects();
  });
});

// Live search as you type
searchBox.addEventListener('input', updateProjects);

// Reset button in the empty state
resetBtn.addEventListener('click', function () {
  searchBox.value = '';
  category = 'all';
  filterBtns.forEach(function (b) {
    b.classList.replace('btn-primary', 'btn-outline-primary');
  });
  filterBtns[0].classList.replace('btn-outline-primary', 'btn-primary');
  updateProjects();
});

updateProjects();   // run once when the page loads



const form = document.getElementById('contactForm');
const feedback = document.getElementById('formSuccess');

form.addEventListener('submit', function (event) {
  event.preventDefault();               // stop the page reloading
  feedback.classList.add('d-none');
  form.classList.add('was-validated');  // Bootstrap shows red/green borders + messages

  if (!form.checkValidity()) {
    const firstInvalid = form.querySelector(':invalid');
    if (firstInvalid) firstInvalid.focus();   // jump to the first problem
    return;
  }

  const values = new FormData(form);
  const firstName = String(values.get('fullName')).trim().split(/\s+/)[0];
  feedback.textContent = 'Thanks, ' + firstName + '! Your message passed validation. No email was sent.';
  feedback.classList.remove('d-none');
  form.reset();
  form.classList.remove('was-validated');
  feedback.focus();
});

// Close the phone menu after a link is clicked 
const navMenu = document.getElementById('navLinks');
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navMenu.classList.remove('show');
  });
});