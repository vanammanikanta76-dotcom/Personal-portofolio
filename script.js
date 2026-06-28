// Handle Contact Form Interaction
document.getElementById('contact-form').addEventListener('submit', function(event) {
    // Prevent the default browser reload action
    event.preventDefault();

    // Capture the input values
    const name = document.getElementById('user-name').value;
    const email = document.getElementById('user-email').value;
    const message = document.getElementById('user-message').value;

    // Display alert confirmation to user
    alert(`Success! Thank you ${name}. Your message has been logged inside the interface.`);

    // Log the data to the developer console
    console.log("Form Submitted:", { name, email, message });

    // Reset fields back to blank
    this.reset();
});