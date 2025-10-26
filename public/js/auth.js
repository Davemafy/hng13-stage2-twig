document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginTab = document.querySelector('[data-tab="login"]');
    const signupTab = document.querySelector('[data-tab="signup"]');
    const authTabs = document.querySelectorAll('.auth-tab');

    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            authTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            if (tabName === 'login') {
                loginForm.classList.add('active');
                signupForm.classList.remove('active');
            } else {
                signupForm.classList.add('active');
                loginForm.classList.remove('active');
            }
            
            clearErrors();
        });
    });

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        clearErrors();
        
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        
        if (!validateEmail(email)) {
            showError('loginEmailError', 'Please enter a valid email address');
            return;
        }
        
        if (password.length < 6) {
            showError('loginPasswordError', 'Password must be at least 6 characters');
            return;
        }
        
        const users = JSON.parse(localStorage.getItem('ticketapp_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            const sessionToken = generateSessionToken();
            localStorage.setItem('ticketapp_session', sessionToken);
            localStorage.setItem('ticketapp_current_user', JSON.stringify({
                name: user.name,
                email: user.email
            }));
            
            showToast('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = '/dashboard';
            }, 1000);
        } else {
            showError('loginFormError', 'Invalid email or password');
        }
    });

    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        clearErrors();
        
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;
        
        let hasError = false;
        
        if (name.length < 2) {
            showError('signupNameError', 'Name must be at least 2 characters');
            hasError = true;
        }
        
        if (!validateEmail(email)) {
            showError('signupEmailError', 'Please enter a valid email address');
            hasError = true;
        }
        
        if (password.length < 6) {
            showError('signupPasswordError', 'Password must be at least 6 characters');
            hasError = true;
        }
        
        if (password !== confirmPassword) {
            showError('signupConfirmPasswordError', 'Passwords do not match');
            hasError = true;
        }
        
        if (hasError) return;
        
        const users = JSON.parse(localStorage.getItem('ticketapp_users') || '[]');
        
        if (users.find(u => u.email === email)) {
            showError('signupFormError', 'An account with this email already exists');
            return;
        }
        
        users.push({
            name: name,
            email: email,
            password: password,
            createdAt: new Date().toISOString()
        });
        
        localStorage.setItem('ticketapp_users', JSON.stringify(users));
        
        const sessionToken = generateSessionToken();
        localStorage.setItem('ticketapp_session', sessionToken);
        localStorage.setItem('ticketapp_current_user', JSON.stringify({
            name: name,
            email: email
        }));
        
        showToast('Account created successfully! Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = '/dashboard';
        }, 1000);
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function generateSessionToken() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }

    function clearErrors() {
        const errorElements = document.querySelectorAll('.form-error');
        errorElements.forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
    }

    function showToast(message, type = 'info') {
        const toast = document.getElementById('authToast');
        toast.textContent = message;
        toast.className = 'toast toast-' + type + ' toast-show';
        
        setTimeout(() => {
            toast.classList.remove('toast-show');
        }, 3000);
    }
});
