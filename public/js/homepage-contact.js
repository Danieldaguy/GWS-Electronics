// Contact form handling
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('homepage-contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
});

async function handleContactFormSubmit(e) {
    e.preventDefault();
    
    // Clear previous messages
    clearMessages();
    
    // Validate form
    if (!validateContactForm()) {
        return;
    }
    
    // Check honeypot
    const website = document.getElementById('website').value;
    if (website) {
        // Honeypot filled - likely a bot
        showSuccessMessage();
        return;
    }
    
    const submitBtn = document.getElementById('contact-submit-btn');
    const submitText = document.getElementById('contact-submit-text');
    const submitSpinner = document.getElementById('contact-submit-spinner');
    
    try {
        // Disable submit button
        submitBtn.disabled = true;
        submitSpinner.classList.remove('hidden');
        submitText.textContent = 'Sending...';
        
        // Get form data
        const nameValue = document.getElementById('contact-name').value;
        const emailValue = document.getElementById('contact-email').value;
        const messageValue = document.getElementById('contact-message').value;
        
        // Send via EmailJS
        const templateParams = {
            to_email: 'gwselectronics@gmail.com, danielgyebi17@gmail.com',
            form_type: 'Contact Form',
            name: nameValue,
            email: emailValue,
            message: messageValue,
            product_category: 'N/A',
            product_name: 'N/A',
            phone: 'N/A',
            budget: 'N/A',
            special_requests: 'N/A'
        };
        
        await emailjs.send('service_hjg23e8', 'template_5s6kp8k', templateParams);
        
        showSuccessMessage();
        document.getElementById('homepage-contact-form').reset();
        
    } catch (error) {
        console.error('Error submitting form:', error);
        showErrorMessage('Error sending message. Please check your connection and try again.');
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitSpinner.classList.add('hidden');
        submitText.textContent = 'Send Message';
    }
}

function validateContactForm() {
    let isValid = true;
    
    // Validate name
    const nameField = document.getElementById('contact-name');
    const nameError = document.getElementById('contact-name-error');
    const name = nameField.value.trim();
    
    if (!name) {
        isValid = false;
        nameField.classList.add('border-red-500');
        nameError.textContent = 'Name is required';
        nameError.classList.remove('hidden');
    } else if (name.length < 2) {
        isValid = false;
        nameField.classList.add('border-red-500');
        nameError.textContent = 'Name must be at least 2 characters';
        nameError.classList.remove('hidden');
    } else {
        nameField.classList.remove('border-red-500');
        nameError.classList.add('hidden');
    }
    
    // Validate email
    const emailField = document.getElementById('contact-email');
    const emailError = document.getElementById('contact-email-error');
    const email = emailField.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        isValid = false;
        emailField.classList.add('border-red-500');
        emailError.textContent = 'Email is required';
        emailError.classList.remove('hidden');
    } else if (!emailRegex.test(email)) {
        isValid = false;
        emailField.classList.add('border-red-500');
        emailError.textContent = 'Please enter a valid email address';
        emailError.classList.remove('hidden');
    } else {
        emailField.classList.remove('border-red-500');
        emailError.classList.add('hidden');
    }
    
    // Validate message
    const messageField = document.getElementById('contact-message');
    const messageError = document.getElementById('contact-message-error');
    const message = messageField.value.trim();
    
    if (!message) {
        isValid = false;
        messageField.classList.add('border-red-500');
        messageError.textContent = 'Message is required';
        messageError.classList.remove('hidden');
    } else if (message.length < 10) {
        isValid = false;
        messageField.classList.add('border-red-500');
        messageError.textContent = 'Message must be at least 10 characters';
        messageError.classList.remove('hidden');
    } else {
        messageField.classList.remove('border-red-500');
        messageError.classList.add('hidden');
    }
    
    return isValid;
}

function showSuccessMessage() {
    const successMessage = document.getElementById('contact-success-message');
    successMessage.classList.remove('hidden');
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Hide after 5 seconds
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 5000);
}

function showErrorMessage(message) {
    const errorMessage = document.getElementById('contact-error-message');
    const errorText = document.getElementById('contact-error-text');
    
    errorText.textContent = message || 'Something went wrong. Please try again.';
    errorMessage.classList.remove('hidden');
    
    // Scroll to error message
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function clearMessages() {
    document.getElementById('contact-success-message').classList.add('hidden');
    document.getElementById('contact-error-message').classList.add('hidden');
    
    // Clear field errors
    document.querySelectorAll('[id$="-error"]').forEach(error => {
        error.classList.add('hidden');
        error.textContent = '';
    });
    
    // Remove error borders
    document.querySelectorAll('#contact-name, #contact-email, #contact-message').forEach(field => {
        field.classList.remove('border-red-500');
    });
}
