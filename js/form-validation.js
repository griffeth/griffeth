// Form validation and submission handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validate form
            let valid = true;
            let errorMessages = [];
            
            if (name === '') {
                valid = false;
                errorMessages.push('Name is required');
                document.getElementById('name').classList.add('error');
            } else {
                document.getElementById('name').classList.remove('error');
            }
            
            if (message === '') {
                valid = false;
                errorMessages.push('Message is required');
                document.getElementById('message').classList.add('error');
            } else {
                document.getElementById('message').classList.remove('error');
            }
            
            // If form is valid, proceed with submission
            if (valid) {
                // This site has no server, so open a draft in the visitor's email app
                const subject = encodeURIComponent(`Website message from ${name}`);
                const body = encodeURIComponent(message);
                window.location.href = `mailto:griffeth.brandon@gmail.com?subject=${subject}&body=${body}`;
                showFormMessage('Your email app should open with a draft. Press send there to reach me. If nothing opened, write to griffeth.brandon@gmail.com.', 'success');
            } else {
                // Show error message
                showFormMessage(`Please correct the following errors: ${errorMessages.join(', ')}`, 'error');
            }
        });
    }
    
    // Helper functions
    function showFormMessage(message, type) {
        // Remove any existing message
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageElement = document.createElement('div');
        messageElement.className = `form-message ${type === 'success' ? 'success' : 'error'}`;
        messageElement.innerText = message;
        
        // Add message to the form
        contactForm.insertBefore(messageElement, contactForm.firstChild);
        
        // Fade in the message
        setTimeout(() => {
            messageElement.style.opacity = '1';
        }, 10);
    }
    
    // Add error styling to the CSS
    const styleElement = document.createElement('style');
    styleElement.innerHTML = `
        .form-control.error {
            border-color: #ff4d4d;
            background-color: rgba(255, 77, 77, 0.05);
        }
        
        .form-message {
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 20px;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .form-message.success {
            background-color: rgba(39, 174, 96, 0.1);
            border: 1px solid rgba(39, 174, 96, 0.3);
            color: #27ae60;
        }
        
        .form-message.error {
            background-color: rgba(255, 77, 77, 0.1);
            border: 1px solid rgba(255, 77, 77, 0.3);
            color: #ff4d4d;
        }
    `;
    document.head.appendChild(styleElement);
});
