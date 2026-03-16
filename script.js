document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const formMessage = document.getElementById('formMessage');
    // Simple form validation and feedback
    if (name && email && message) {
        formMessage.textContent = 'Thank you for contacting us, ' + name + '!';
        formMessage.style.color = 'lightgreen';
        this.reset();
    } else {
        formMessage.textContent = 'Please fill in all fields.';
        formMessage.style.color = 'orange';
    }
});
