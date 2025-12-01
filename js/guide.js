// KYC Guide JavaScript Functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeGuide();
});

function initializeGuide() {
    initializeNavigation();
    initializeStepProgression();
    initializeFAQ();
    initializeDocumentExamples();
    initializeProgressTracking();
    initializeFormPreviews();
    initializeTips();
    initializeSupport();
}

// Navigation functionality
function initializeNavigation() {
    const backToPortalBtn = document.getElementById('backToPortal');
    const startKycBtn = document.getElementById('startKyc');
    
    if (backToPortalBtn) {
        backToPortalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Check if user is authenticated
            const userData = localStorage.getItem('userData');
            if (userData) {
                window.location.href = 'KycPortal.php';
            } else {
                showAuthModal();
            }
        });
    }
    
    if (startKycBtn) {
        startKycBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Track guide completion
            trackGuideCompletion();
            // Redirect to KYC portal
            window.location.href = 'KycPortal.php';
        });
    }
}

// Step progression and scrolling
function initializeStepProgression() {
    const stepGuides = document.querySelectorAll('.step-guide');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('step-visible');
                animateStepNumber(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });
    
    stepGuides.forEach(step => {
        observer.observe(step);
    });
}

function animateStepNumber(stepElement) {
    const numberElement = stepElement.querySelector('.step-guide__number');
    if (numberElement && !numberElement.classList.contains('animated')) {
        numberElement.classList.add('animated');
        numberElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            numberElement.style.transform = 'scale(1)';
        }, 300);
    }
}

// FAQ functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');
        
        if (question && answer && icon) {
            question.addEventListener('click', function() {
                const isOpen = item.classList.contains('faq-open');
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('faq-open');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        const otherIcon = otherItem.querySelector('.faq-icon');
                        if (otherAnswer) otherAnswer.style.maxHeight = '0px';
                        if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                    }
                });
                
                // Toggle current FAQ item
                if (isOpen) {
                    item.classList.remove('faq-open');
                    answer.style.maxHeight = '0px';
                    icon.style.transform = 'rotate(0deg)';
                } else {
                    item.classList.add('faq-open');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    icon.style.transform = 'rotate(180deg)';
                }
                
                // Track FAQ interactions
                trackFAQInteraction(question.textContent, !isOpen);
            });
        }
    });
}

// Document examples interaction
function initializeDocumentExamples() {
    const exampleCards = document.querySelectorAll('.example-card');
    
    exampleCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const image = card.querySelector('.example-image');
            if (image && !image.classList.contains('blurred')) {
                image.style.transform = 'scale(1.05)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const image = card.querySelector('.example-image');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
    });
    
    // Add click handlers for document tips
    const documentTips = document.querySelectorAll('.detail-card--tips');
    documentTips.forEach(tip => {
        tip.addEventListener('click', function() {
            showDocumentTip(tip);
        });
    });
}

function showDocumentTip(tipElement) {
    const tipContent = tipElement.innerHTML;
    showModal('Document Tip', tipContent);
}

// Progress tracking
function initializeProgressTracking() {
    const progressDots = document.querySelectorAll('.timeline-dot');
    
    // Simulate progress updates
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressDot(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    progressDots.forEach(dot => {
        observer.observe(dot);
    });
}

function animateProgressDot(dotElement) {
    if (dotElement.classList.contains('timeline-dot--pending')) {
        dotElement.style.animation = 'pulse 2s infinite';
    }
}

// Form previews interaction
function initializeFormPreviews() {
    const formPreviews = document.querySelectorAll('.form-preview');
    
    formPreviews.forEach(preview => {
        const fields = preview.querySelectorAll('.field');
        
        fields.forEach((field, index) => {
            setTimeout(() => {
                field.style.opacity = '1';
                field.style.transform = 'translateY(0)';
            }, index * 100);
        });
    });
}

// Tips interaction
function initializeTips() {
    const tipCards = document.querySelectorAll('.tip-card');
    
    tipCards.forEach(card => {
        card.addEventListener('click', function() {
            const tipTitle = card.querySelector('h3').textContent;
            const tipContent = card.querySelector('p').textContent;
            showTipModal(tipTitle, tipContent);
        });
    });
}

function showTipModal(title, content) {
    const modal = createModal();
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>${content}</p>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="closeModal()">Got it!</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('modal-open'), 10);
}

// Support functionality
function initializeSupport() {
    const supportMethods = document.querySelectorAll('.support-method');
    
    supportMethods.forEach(method => {
        method.addEventListener('click', function() {
            const type = method.getAttribute('data-type');
            handleSupportMethod(type);
        });
    });
    
    const contactSupportBtn = document.getElementById('contactSupport');
    if (contactSupportBtn) {
        contactSupportBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showContactForm();
        });
    }
}

function handleSupportMethod(type) {
    switch(type) {
        case 'chat':
            openLiveChat();
            break;
        case 'email':
            openEmailClient();
            break;
        case 'phone':
            showPhoneNumbers();
            break;
        case 'ticket':
            showTicketForm();
            break;
    }
}

function openLiveChat() {
    // Simulate live chat opening
    showNotification('Live chat is opening...', 'info');
    setTimeout(() => {
        showNotification('Connected to support agent', 'success');
    }, 2000);
}

function openEmailClient() {
    const subject = encodeURIComponent('KYC Withdrawal Guide Support');
    const body = encodeURIComponent('I need help with the KYC verification process for withdrawal.');
    window.open(`mailto:support@example.com?subject=${subject}&body=${body}`);
}

function showPhoneNumbers() {
    showModal('Contact Numbers', `
        <div class="phone-numbers">
            <div class="phone-item">
                <strong>General Support:</strong><br>
                +1 (555) 123-4567<br>
                <small>Mon-Fri 9AM-6PM EST</small>
            </div>
            <div class="phone-item">
                <strong>KYC Support:</strong><br>
                +1 (555) 987-6543<br>
                <small>24/7 Available</small>
            </div>
        </div>
    `);
}

function showTicketForm() {
    const ticketForm = `
        <form class="ticket-form">
            <div class="form-group">
                <label>Subject</label>
                <input type="text" placeholder="Brief description of your issue" required>
            </div>
            <div class="form-group">
                <label>Category</label>
                <select required>
                    <option value="">Select category</option>
                    <option value="document">Document Verification</option>
                    <option value="identity">Identity Verification</option>
                    <option value="address">Address Verification</option>
                    <option value="withdrawal">Withdrawal Issues</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label>Message</label>
                <textarea rows="4" placeholder="Describe your issue in detail" required></textarea>
            </div>
            <div class="form-actions">
                <button type="button" onclick="closeModal()" class="btn btn-secondary">Cancel</button>
                <button type="submit" class="btn btn-primary">Submit Ticket</button>
            </div>
        </form>
    `;
    
    showModal('Submit Support Ticket', ticketForm);
}

function showContactForm() {
    const contactForm = `
        <form class="contact-form">
            <div class="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your full name" required>
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" placeholder="your.email@example.com" required>
            </div>
            <div class="form-group">
                <label>Subject</label>
                <input type="text" placeholder="What do you need help with?" required>
            </div>
            <div class="form-group">
                <label>Message</label>
                <textarea rows="4" placeholder="Describe your question or issue" required></textarea>
            </div>
            <div class="form-actions">
                <button type="button" onclick="closeModal()" class="btn btn-secondary">Cancel</button>
                <button type="submit" class="btn btn-primary">Send Message</button>
            </div>
        </form>
    `;
    
    showModal('Contact Support', contactForm);
}

// Modal utilities
function createModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-dialog"></div>
    `;
    
    // Close on backdrop click
    modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
    
    return modal;
}

function showModal(title, content) {
    const modal = createModal();
    const dialog = modal.querySelector('.modal-dialog');
    
    dialog.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('modal-open'), 10);
    
    // Handle form submissions in modal
    const forms = dialog.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', handleModalFormSubmit);
    });
}

function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.classList.remove('modal-open');
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }
}

function handleModalFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        showNotification('Message sent successfully!', 'success');
        closeModal();
    }, 2000);
}

// Authentication modal
function showAuthModal() {
    const authContent = `
        <div class="auth-required">
            <div class="auth-icon">🔒</div>
            <h4>Authentication Required</h4>
            <p>You need to sign in to access the KYC portal.</p>
            <div class="auth-actions">
                <a href="auth.php" class="btn btn-primary">Sign In</a>
                <button onclick="closeModal()" class="btn btn-secondary">Cancel</button>
            </div>
        </div>
    `;
    
    showModal('Access Required', authContent);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        removeNotification(notification);
    }, 5000);
    
    // Manual close
    notification.querySelector('.notification-close').addEventListener('click', () => {
        removeNotification(notification);
    });
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('notification--show');
    }, 10);
}

function getNotificationIcon(type) {
    const icons = {
        info: 'ℹ️',
        success: '✅',
        warning: '⚠️',
        error: '❌'
    };
    return icons[type] || icons.info;
}

function removeNotification(notification) {
    notification.classList.remove('notification--show');
    setTimeout(() => {
        if (notification.parentNode) {
            document.body.removeChild(notification);
        }
    }, 300);
}

// Analytics and tracking
function trackGuideCompletion() {
    const timestamp = new Date().toISOString();
    const trackingData = {
        event: 'guide_completed',
        timestamp: timestamp,
        guide_type: 'kyc_withdrawal',
        user_agent: navigator.userAgent
    };
    
    // Store in localStorage for now
    const existingTracking = JSON.parse(localStorage.getItem('guideTracking') || '[]');
    existingTracking.push(trackingData);
    localStorage.setItem('guideTracking', JSON.stringify(existingTracking));
}

function trackFAQInteraction(question, opened) {
    const trackingData = {
        event: 'faq_interaction',
        question: question,
        action: opened ? 'opened' : 'closed',
        timestamp: new Date().toISOString()
    };
    
    const existingTracking = JSON.parse(localStorage.getItem('guideTracking') || '[]');
    existingTracking.push(trackingData);
    localStorage.setItem('guideTracking', JSON.stringify(existingTracking));
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.querySelector('.modal');
        if (modal) {
            closeModal();
        }
    }
});

// Page load analytics
window.addEventListener('load', function() {
    const loadTime = performance.now();
    const trackingData = {
        event: 'page_load',
        load_time: loadTime,
        page: 'kyc_guide',
        timestamp: new Date().toISOString()
    };
    
    const existingTracking = JSON.parse(localStorage.getItem('guideTracking') || '[]');
    existingTracking.push(trackingData);
    localStorage.setItem('guideTracking', JSON.stringify(existingTracking));
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('Guide JavaScript Error:', e.error);
    showNotification('Something went wrong. Please refresh the page.', 'error');
});

// Initialize animations on scroll
function initScrollAnimations() {
    const elements = document.querySelectorAll('.step-guide, .tip-card, .requirement-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Initialize scroll animations when DOM is ready
document.addEventListener('DOMContentLoaded', initScrollAnimations);