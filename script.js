// ==========================================
// PART 2: INTERACTIVE FEATURES
// ==========================================

// --- Feature 1: Dark Mode Toggle ---
const themeButton = document.getElementById('theme-toggle');
const bodyElement = document.body;

// Event Listener: Listens for a 'click' on the theme button
themeButton.addEventListener('click', function() {
    // Toggles the 'dark-mode' class on the body element
    bodyElement.classList.toggle('dark-mode');

    // Logic to change button text based on current mode
    if (bodyElement.classList.contains('dark-mode')) {
        themeButton.textContent = '☀️ Switch to Light Mode';
    } else {
        themeButton.textContent = '🌙 Switch to Dark Mode';
    }
});

// --- Feature 2: Collapsible FAQ (Accordion) ---
// Select all elements with the class 'faq-question'
const faqQuestions = document.querySelectorAll('.faq-question');

// Loop through each question button to add an event listener
faqQuestions.forEach(function(question) {
    question.addEventListener('click', function() {
        // Toggle the "active" class to highlight the button
        this.classList.toggle('active');

        // Select the next sibling element (which is the answer div)
        const answer = this.nextElementSibling;

        // Toggle visibility: if block, make none; if none, make block
        if (answer.style.display === 'block') {
            answer.style.display = 'none';
        } else {
            answer.style.display = 'block';
        }
    });
});


// ==========================================
// PART 3: FORM VALIDATION
// ==========================================

const form = document.getElementById('signup-form');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const successMsg = document.getElementById('success-msg');

// Helper function to show error
function showError(input, message) {
    const errorDisplay = document.getElementById(input.id + '-error');
    input.classList.add('error');           // Add red border
    input.classList.remove('success');      // Remove green border if it was there
    errorDisplay.textContent = message;     // Set error text
    errorDisplay.style.visibility = 'visible'; // Make text visible
}

// Helper function to show success
function showSuccess(input) {
    const errorDisplay = document.getElementById(input.id + '-error');
    input.classList.add('success');         // Add green border
    input.classList.remove('error');        // Remove red border
    errorDisplay.style.visibility = 'hidden'; // Hide error text
}

// Check Email validity using Regex
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// Event Listener: Listens for the form 'submit' event
form.addEventListener('submit', function(event) {
    // PREVENT the form from actually submitting to a server
    event.preventDefault();

    let isFormValid = true;

    // 1. Validate Username
    if (usernameInput.value.trim() === '') {
        showError(usernameInput, 'Username cannot be empty.');
        isFormValid = false;
    } else {
        showSuccess(usernameInput);
    }

    // 2. Validate Email
    if (emailInput.value.trim() === '') {
        showError(emailInput, 'Email cannot be empty.');
        isFormValid = false;
    } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email address.');
        isFormValid = false;
    } else {
        showSuccess(emailInput);
    }

    // 3. Validate Password
    if (passwordInput.value.length < 6) {
        showError(passwordInput, 'Password must be at least 6 characters.');
        isFormValid = false;
    } else {
        showSuccess(passwordInput);
    }

    // Final Success Check
    if (isFormValid) {
        successMsg.textContent = "🎉 Form submitted successfully!";
    } else {
        successMsg.textContent = "";
    }
});