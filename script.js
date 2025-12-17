// Configuration - Replace this URL with your Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbytata6Bm0cSGm_TdOyj50ipwF8hexzsD_7czDDBCfs6Cj80SOngj7Vyf8LqBiAs6Gkqw/exec';

// Form submission handler
document.getElementById('registrationForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');

    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    // Clear previous messages
    formMessage.className = 'form-message';
    formMessage.style.display = 'none';

    // Collect form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        college: document.getElementById('college').value,
        year: document.getElementById('year').value,
        experience: document.getElementById('experience').value,
        motivation: document.getElementById('motivation').value,
        timestamp: new Date().toISOString()
    };

    try {
        // Check if URL is configured
        if (GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
            throw new Error('Google Sheets integration not configured. Please follow setup instructions in SETUP.md');
        }

        // Send data to Google Sheets
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Important for Google Apps Script
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        // Since we're using no-cors mode, we won't get a readable response
        // Assume success if no error is thrown
        formMessage.className = 'form-message success';
        formMessage.textContent = 'Thank you for registering! We\'ll contact you soon with course details.';

        // Reset form
        document.getElementById('registrationForm').reset();

        // Optional: Send to console for debugging
        console.log('Form submitted:', formData);

    } catch (error) {
        console.error('Error:', error);
        formMessage.className = 'form-message error';
        formMessage.textContent = error.message || 'Something went wrong. Please try again or contact us directly at karmav44990@gmail.com';
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Register Interest';
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form validation feedback
const inputs = document.querySelectorAll('input[required], select[required]');
inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim() === '') {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = '#10b981';
        }
    });

    input.addEventListener('focus', function() {
        this.style.borderColor = '#2563eb';
    });
});
