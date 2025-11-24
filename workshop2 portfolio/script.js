
const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

function toggleMenu() {
    navLinks.classList.toggle('open');
    const isExpanded = navLinks.classList.contains('open');
    menuButton.setAttribute('aria-expanded', isExpanded);
    menuButton.innerHTML = isExpanded ? '✕' : '☰';
}

menuButton.addEventListener('click', toggleMenu);

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
            toggleMenu();
        }
    });
});

const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message'); 

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    console.log(name, email, message)
    if (name === '' || email === '' || message === '') {
        messageDiv.textContent = 'Please fill out all required fields.';
        messageDiv.style.color = 'red';
    } else {
        messageDiv.textContent = 'Thank you for your message! I will be in touch shortly.';
        messageDiv.style.color = 'green';
        contactForm.reset();
    }
});

