// Authentication System JavaScript
class AuthSystem {
    constructor() {
        this.currentForm = 'login';
        this.users = JSON.parse(localStorage.getItem('kycUsers') || '[]');
        this.currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupPasswordStrength();
        this.checkAuthentication();
    }

    bindEvents() {
        // Form submissions
        document.getElementById('loginForm')?.addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm')?.addEventListener('submit', (e) => this.handleRegister(e));
        document.getElementById('forgotForm')?.addEventListener('submit', (e) => this.handleForgotPassword(e));

        // Real-time validation
        document.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('blur', (e) => this.validateField(e.target));
            input.addEventListener('input', (e) => this.clearError(e.target));
        });

        // Password strength
        const registerPassword = document.getElementById('register-password');
        if (registerPassword) {
            registerPassword.addEventListener('input', (e) => this.checkPasswordStrength(e.target.value));
        }

        // Confirm password matching
        const confirmPassword = document.getElementById('confirm-password');
        if (confirmPassword) {
            confirmPassword.addEventListener('input', (e) => this.validatePasswordMatch());
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        
        const email = formData.get('email') || document.getElementById('login-email').value;
        const password = formData.get('password') || document.getElementById('login-password').value;

        // Clear previous errors
        this.clearAllErrors();

        // Validate fields
        if (!this.validateEmail(email)) {
            this.showError('login-email-error', 'Please enter a valid email address');
            return;
        }

        if (!password) {
            this.showError('login-password-error', 'Please enter your password');
            return;
        }

        // Show loading state
        this.setButtonLoading(form.querySelector('.form-button'), true);

        // Simulate API call
        setTimeout(() => {
            const user = this.users.find(u => u.email === email && u.password === password);
            
            if (user) {
                this.setCurrentUser(user);
                this.showNotification('Login successful! Redirecting to dashboard...', 'success');
                
                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                this.showError('login-password-error', 'Invalid email or password');
                this.setButtonLoading(form.querySelector('.form-button'), false);
            }
        }, 1500);
    }

    async handleRegister(e) {
        e.preventDefault();
        const form = e.target;
        
        const firstName = document.getElementById('first-name').value;
        const lastName = document.getElementById('last-name').value;
        const email = document.getElementById('register-email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const termsAccepted = document.getElementById('terms-agree').checked;

        // Clear previous errors
        this.clearAllErrors();

        // Validate all fields
        let hasErrors = false;

        if (!firstName) {
            this.showError('first-name-error', 'First name is required');
            hasErrors = true;
        }

        if (!lastName) {
            this.showError('last-name-error', 'Last name is required');
            hasErrors = true;
        }

        if (!this.validateEmail(email)) {
            this.showError('register-email-error', 'Please enter a valid email address');
            hasErrors = true;
        } else if (this.users.find(u => u.email === email)) {
            this.showError('register-email-error', 'Email already registered');
            hasErrors = true;
        }

        if (!this.validatePhone(phone)) {
            this.showError('phone-error', 'Please enter a valid phone number');
            hasErrors = true;
        }

        if (!this.isPasswordStrong(password)) {
            this.showError('register-password-error', 'Password must be at least 8 characters with uppercase, lowercase, number and special character');
            hasErrors = true;
        }

        if (password !== confirmPassword) {
            this.showError('confirm-password-error', 'Passwords do not match');
            hasErrors = true;
        }

        if (!termsAccepted) {
            this.showError('terms-error', 'You must accept the terms and conditions');
            hasErrors = true;
        }

        if (hasErrors) return;

        // Show loading state
        this.setButtonLoading(form.querySelector('.form-button'), true);

        // Simulate API call
        setTimeout(() => {
            const newUser = {
                id: Date.now().toString(),
                firstName,
                lastName,
                email,
                phone,
                password,
                registeredAt: new Date().toISOString(),
                kycStatus: 'pending',
                emailVerified: false
            };

            this.users.push(newUser);
            localStorage.setItem('kycUsers', JSON.stringify(this.users));

            this.showNotification('Account created successfully! Please check your email for verification.', 'success');
            
            // Auto switch to login
            setTimeout(() => {
                this.switchToLogin();
                document.getElementById('login-email').value = email;
            }, 2000);

            this.setButtonLoading(form.querySelector('.form-button'), false);
        }, 2000);
    }

    async handleForgotPassword(e) {
        e.preventDefault();
        const form = e.target;
        const email = document.getElementById('forgot-email').value;

        if (!this.validateEmail(email)) {
            this.showError('forgot-email-error', 'Please enter a valid email address');
            return;
        }

        this.setButtonLoading(form.querySelector('.form-button'), true);

        // Simulate API call
        setTimeout(() => {
            const user = this.users.find(u => u.email === email);
            
            if (user) {
                this.showNotification('Password reset instructions sent to your email!', 'success');
            } else {
                this.showNotification('If an account with this email exists, you will receive reset instructions.', 'success');
            }

            setTimeout(() => {
                this.backToLogin();
            }, 2000);

            this.setButtonLoading(form.querySelector('.form-button'), false);
        }, 1500);
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldId = field.id;

        switch (fieldId) {
            case 'login-email':
            case 'register-email':
            case 'forgot-email':
                if (!this.validateEmail(value)) {
                    this.showError(fieldId + '-error', 'Please enter a valid email address');
                    this.setFieldState(field, 'error');
                } else {
                    this.setFieldState(field, 'success');
                }
                break;

            case 'first-name':
            case 'last-name':
                if (!value) {
                    this.showError(fieldId + '-error', 'This field is required');
                    this.setFieldState(field, 'error');
                } else {
                    this.setFieldState(field, 'success');
                }
                break;

            case 'phone':
                if (!this.validatePhone(value)) {
                    this.showError('phone-error', 'Please enter a valid phone number');
                    this.setFieldState(field, 'error');
                } else {
                    this.setFieldState(field, 'success');
                }
                break;

            case 'register-password':
                if (!this.isPasswordStrong(value)) {
                    this.setFieldState(field, 'error');
                } else {
                    this.setFieldState(field, 'success');
                }
                break;

            case 'confirm-password':
                this.validatePasswordMatch();
                break;
        }
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validatePhone(phone) {
        const phoneRegex = /^[\+]?[\s\-\(\)]*([0-9][\s\-\(\)]*){10,}$/;
        return phoneRegex.test(phone);
    }

    isPasswordStrong(password) {
        const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return strongPasswordRegex.test(password);
    }

    checkPasswordStrength(password) {
        const strengthMeter = document.querySelector('.strength-fill');
        const strengthText = document.querySelector('.strength-text');

        if (!strengthMeter || !strengthText) return;

        let strength = 0;
        let strengthLabel = 'Very Weak';

        if (password.length >= 8) strength += 1;
        if (/[a-z]/.test(password)) strength += 1;
        if (/[A-Z]/.test(password)) strength += 1;
        if (/\d/.test(password)) strength += 1;
        if (/[@$!%*?&]/.test(password)) strength += 1;

        // Reset classes
        strengthMeter.className = 'strength-fill';

        switch (strength) {
            case 0:
            case 1:
                strengthMeter.classList.add('weak');
                strengthLabel = 'Very Weak';
                break;
            case 2:
                strengthMeter.classList.add('weak');
                strengthLabel = 'Weak';
                break;
            case 3:
                strengthMeter.classList.add('fair');
                strengthLabel = 'Fair';
                break;
            case 4:
                strengthMeter.classList.add('good');
                strengthLabel = 'Good';
                break;
            case 5:
                strengthMeter.classList.add('strong');
                strengthLabel = 'Strong';
                break;
        }

        strengthText.textContent = `Password strength: ${strengthLabel}`;
    }

    validatePasswordMatch() {
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const confirmField = document.getElementById('confirm-password');

        if (confirmPassword && password !== confirmPassword) {
            this.showError('confirm-password-error', 'Passwords do not match');
            this.setFieldState(confirmField, 'error');
        } else if (confirmPassword) {
            this.setFieldState(confirmField, 'success');
            this.clearError(confirmField);
        }
    }

    setFieldState(field, state) {
        field.classList.remove('error', 'success');
        if (state) {
            field.classList.add(state);
        }
    }

    showError(errorId, message) {
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }

    clearError(field) {
        const errorId = field.id + '-error';
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
        field.classList.remove('error', 'success');
    }

    clearAllErrors() {
        document.querySelectorAll('.form-error').forEach(error => {
            error.textContent = '';
            error.style.display = 'none';
        });
        document.querySelectorAll('.form-input').forEach(input => {
            input.classList.remove('error', 'success');
        });
    }

    setButtonLoading(button, loading) {
        if (loading) {
            button.classList.add('loading');
            button.disabled = true;
        } else {
            button.classList.remove('loading');
            button.disabled = false;
        }
    }

    setCurrentUser(user) {
        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    checkAuthentication() {
        // If user is already logged in and on auth page, redirect to dashboard
        if (this.currentUser && window.location.pathname.includes('auth')) {
            window.location.href = 'dashboard.html';
        }
    }

    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        const messageElement = notification.querySelector('.notification-message');
        const iconElement = notification.querySelector('.notification-icon');

        messageElement.textContent = message;
        
        if (type === 'success') {
            iconElement.textContent = '✅';
            notification.classList.remove('error');
        } else {
            iconElement.textContent = '❌';
            notification.classList.add('error');
        }

        notification.classList.add('show');

        // Auto hide after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    }

    setupPasswordStrength() {
        // Initialize password strength meter
        const registerPassword = document.getElementById('register-password');
        if (registerPassword) {
            this.checkPasswordStrength('');
        }
    }
}

// Form switching functions
function switchToLogin() {
    document.getElementById('login-form').classList.add('active');
    document.getElementById('register-form').classList.remove('active');
    document.getElementById('forgot-form').classList.remove('active');
    
    document.getElementById('login-welcome').classList.add('active');
    document.getElementById('register-welcome').classList.remove('active');
}

function switchToRegister() {
    document.getElementById('login-form').classList.remove('active');
    document.getElementById('register-form').classList.add('active');
    document.getElementById('forgot-form').classList.remove('active');
    
    document.getElementById('login-welcome').classList.remove('active');
    document.getElementById('register-welcome').classList.add('active');
}

function showForgotPassword() {
    document.getElementById('login-form').classList.remove('active');
    document.getElementById('register-form').classList.remove('active');
    document.getElementById('forgot-form').classList.add('active');
}

function backToLogin() {
    switchToLogin();
}

function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const toggle = field.parentElement.querySelector('.password-toggle');
    
    if (field.type === 'password') {
        field.type = 'text';
        toggle.querySelector('.password-toggle-icon').textContent = '🙈';
    } else {
        field.type = 'password';
        toggle.querySelector('.password-toggle-icon').textContent = '👁️';
    }
}

function socialLogin(provider) {
    // Simulate social login
    const authSystem = new AuthSystem();
    authSystem.showNotification(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login coming soon!`, 'success');
}

function closeNotification() {
    document.getElementById('notification').classList.remove('show');
}

// Initialize authentication system
document.addEventListener('DOMContentLoaded', function() {
    window.authSystem = new AuthSystem();
});