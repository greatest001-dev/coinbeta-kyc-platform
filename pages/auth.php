<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="KYC Portal Authentication - Secure Login & Registration">
    <title>Login - KYC Portal | COINBETA</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="../css/auth.css">
    <link rel="stylesheet" href="../css/responsive.css">
</head>
<body class="auth-body">
    <div class="auth-container">
        <!-- Left Panel - Welcome/Branding -->
        <div class="auth-panel auth-panel--welcome">
            <div class="auth-welcome">
                <div class="auth-logo">
                    <h1>COINBETA</h1>
                    <p class="auth-tagline">Invest smart, diversify wide, grow wealth securely</p>
                </div>
                
                <div class="auth-welcome-content">
                    <div id="login-welcome" class="welcome-section active">
                        <h2>Hello, Welcome!</h2>
                        <p>Enter your personal details and start your KYC journey with us</p>
                        <div class="auth-switch">
                            <p>Don't have an account?</p>
                            <button class="auth-switch-btn" onclick="switchToRegister()">Register</button>
                        </div>
                    </div>
                    
                    <div id="register-welcome" class="welcome-section">
                        <h2>Welcome Back!</h2>
                        <p>To keep connected with us please login with your personal info</p>
                        <div class="auth-switch">
                            <p>Already have an account?</p>
                            <button class="auth-switch-btn" onclick="switchToLogin()">Login</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Panel - Forms -->
        <div class="auth-panel auth-panel--form">
            <!-- Login Form -->
            <div id="login-form" class="auth-form active">
                <div class="auth-form-header">
                    <h2>Login</h2>
                    <p>Access your secure KYC portal</p>
                </div>
                
                <form class="form" id="loginForm">
                    <div class="form-group">
                        <label for="login-email" class="form-label">Email Address</label>
                        <input type="email" id="login-email" class="form-input" required placeholder="your@email.com">
                        <span class="form-error" id="login-email-error"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="login-password" class="form-label">Password</label>
                        <div class="password-input">
                            <input type="password" id="login-password" class="form-input" required placeholder="Enter your password">
                            <button type="button" class="password-toggle" onclick="togglePassword('login-password')">
                                <span class="password-toggle-icon">👁️</span>
                            </button>
                        </div>
                        <span class="form-error" id="login-password-error"></span>
                    </div>
                    
                    <div class="form-options">
                        <label class="checkbox-container">
                            <input type="checkbox" id="remember-me">
                            <span class="checkmark"></span>
                            Remember me
                        </label>
                        <a href="#" class="forgot-password" onclick="showForgotPassword()">Forgot Password?</a>
                    </div>
                    
                    <button type="submit" class="form-button form-button--primary">
                        <span class="button-text">Login</span>
                        <span class="button-loader"></span>
                    </button>
                </form>
                
                <div class="auth-divider">
                    <span>or login with social platforms</span>
                </div>
                
                <div class="social-login">
                    <button class="social-btn social-btn--google" onclick="socialLogin('google')">
                        <span class="social-icon">G</span>
                        Google
                    </button>
                    <button class="social-btn social-btn--facebook" onclick="socialLogin('facebook')">
                        <span class="social-icon">f</span>
                        Facebook
                    </button>
                    <button class="social-btn social-btn--github" onclick="socialLogin('github')">
                        <span class="social-icon">⚡</span>
                        GitHub
                    </button>
                    <button class="social-btn social-btn--linkedin" onclick="socialLogin('linkedin')">
                        <span class="social-icon">in</span>
                        LinkedIn
                    </button>
                </div>
            </div>

            <!-- Register Form -->
            <div id="register-form" class="auth-form">
                <div class="auth-form-header">
                    <h2>Create Account</h2>
                    <p>Join our secure KYC platform</p>
                </div>
                
                <form class="form" id="registerForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="first-name" class="form-label">First Name</label>
                            <input type="text" id="first-name" class="form-input" required placeholder="John">
                            <span class="form-error" id="first-name-error"></span>
                        </div>
                        <div class="form-group">
                            <label for="last-name" class="form-label">Last Name</label>
                            <input type="text" id="last-name" class="form-input" required placeholder="Doe">
                            <span class="form-error" id="last-name-error"></span>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="register-email" class="form-label">Email Address</label>
                        <input type="email" id="register-email" class="form-input" required placeholder="your@email.com">
                        <span class="form-error" id="register-email-error"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="phone" class="form-label">Phone Number</label>
                        <input type="tel" id="phone" class="form-input" required placeholder="+1 (555) 123-4567">
                        <span class="form-error" id="phone-error"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="register-password" class="form-label">Password</label>
                        <div class="password-input">
                            <input type="password" id="register-password" class="form-input" required placeholder="Create a strong password">
                            <button type="button" class="password-toggle" onclick="togglePassword('register-password')">
                                <span class="password-toggle-icon">👁️</span>
                            </button>
                        </div>
                        <span class="form-error" id="register-password-error"></span>
                        <div class="password-strength">
                            <div class="strength-meter">
                                <div class="strength-fill"></div>
                            </div>
                            <span class="strength-text">Password strength: Weak</span>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="confirm-password" class="form-label">Confirm Password</label>
                        <div class="password-input">
                            <input type="password" id="confirm-password" class="form-input" required placeholder="Confirm your password">
                            <button type="button" class="password-toggle" onclick="togglePassword('confirm-password')">
                                <span class="password-toggle-icon">👁️</span>
                            </button>
                        </div>
                        <span class="form-error" id="confirm-password-error"></span>
                    </div>
                    
                    <div class="form-group">
                        <label class="checkbox-container">
                            <input type="checkbox" id="terms-agree" required>
                            <span class="checkmark"></span>
                            I agree to the <a href="#" class="terms-link">Terms & Conditions</a> and <a href="#" class="privacy-link">Privacy Policy</a>
                        </label>
                        <span class="form-error" id="terms-error"></span>
                    </div>
                    
                    <button type="submit" class="form-button form-button--primary">
                        <span class="button-text">Create Account</span>
                        <span class="button-loader"></span>
                    </button>
                </form>
            </div>

            <!-- Forgot Password Form -->
            <div id="forgot-form" class="auth-form">
                <div class="auth-form-header">
                    <h2>Reset Password</h2>
                    <p>Enter your email to receive reset instructions</p>
                </div>
                
                <form class="form" id="forgotForm">
                    <div class="form-group">
                        <label for="forgot-email" class="form-label">Email Address</label>
                        <input type="email" id="forgot-email" class="form-input" required placeholder="your@email.com">
                        <span class="form-error" id="forgot-email-error"></span>
                    </div>
                    
                    <button type="submit" class="form-button form-button--primary">
                        <span class="button-text">Send Reset Link</span>
                        <span class="button-loader"></span>
                    </button>
                    
                    <button type="button" class="form-button form-button--secondary" onclick="backToLogin()">
                        Back to Login
                    </button>
                </form>
            </div>
        </div>
    </div>

    <!-- Success/Error Messages -->
    <div id="notification" class="notification">
        <div class="notification-content">
            <span class="notification-icon"></span>
            <span class="notification-message"></span>
            <button class="notification-close" onclick="closeNotification()">×</button>
        </div>
    </div>

    <script src="../js/auth.js"></script>
</body>
</html>