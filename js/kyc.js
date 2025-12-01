// KYC Portal JavaScript Functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeKYC();
});

function initializeKYC() {
    // Load user data if available
    loadUserData();
    
    // Set minimum date for withdrawal
    setMinDate();
    
    // Initialize form event listeners
    initializeFormListeners();
    
    // Initialize file upload functionality
    initializeFileUploads();
    
    // Initialize progressive form display
    initializeConditionalFields();
    
    // Auto-save form data
    enableAutoSave();
    
    // Show the first step by default
    showStep(1);
}

// Load existing user data from registration
function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    if (userData.email) {
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.value = userData.email;
        }
        
        // Update user name in header
        const userNameSpan = document.getElementById('user-name');
        if (userNameSpan && userData.firstName) {
            userNameSpan.textContent = userData.firstName;
        }
    }
}

// Set minimum withdrawal date to tomorrow
function setMinDate() {
    const withdrawalDateInput = document.getElementById('withdrawal-date');
    if (withdrawalDateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const minDate = tomorrow.toISOString().split('T')[0];
        withdrawalDateInput.setAttribute('min', minDate);
    }
}

// Initialize form listeners
function initializeFormListeners() {
    // Withdrawal type change handler
    const withdrawalType = document.getElementById('withdrawal-type');
    if (withdrawalType) {
        withdrawalType.addEventListener('change', toggleWithdrawalFields);
    }
    
    // Withdrawal reason change handler
    const withdrawalReason = document.getElementById('withdrawal-reason');
    if (withdrawalReason) {
        withdrawalReason.addEventListener('change', toggleOtherReasonField);
    }
    
    // Account number confirmation
    const accountNumber = document.getElementById('account-number');
    const accountNumberConfirm = document.getElementById('account-number-confirm');
    if (accountNumber && accountNumberConfirm) {
        accountNumberConfirm.addEventListener('input', validateAccountNumberMatch);
    }
    
    // Form validation on input
    const requiredInputs = document.querySelectorAll('input[required], select[required]');
    requiredInputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearError);
    });
}

// Initialize file upload functionality
function initializeFileUploads() {
    const uploadAreas = document.querySelectorAll('.upload-area');
    
    uploadAreas.forEach(area => {
        const input = area.querySelector('.upload-input');
        const placeholder = area.querySelector('.upload-placeholder');
        
        if (input && placeholder) {
            // Click to upload
            placeholder.addEventListener('click', () => input.click());
            
            // Drag and drop
            area.addEventListener('dragover', handleDragOver);
            area.addEventListener('dragleave', handleDragLeave);
            area.addEventListener('drop', handleDrop);
            
            // File input change
            input.addEventListener('change', handleFileSelect);
        }
    });
}

// File upload event handlers
function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    const area = e.currentTarget;
    area.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    const input = area.querySelector('.upload-input');
    
    if (files.length > 0 && input) {
        input.files = files;
        handleFileSelect({ target: input });
    }
}

function handleFileSelect(e) {
    const input = e.target;
    const file = input.files[0];
    const area = input.closest('.upload-area');
    
    if (file) {
        // Validate file
        if (validateFile(file, input)) {
            displayFilePreview(file, area);
        } else {
            input.value = '';
        }
    }
}

function validateFile(file, input) {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    
    if (file.size > maxSize) {
        showFieldError(input.id, 'File size must be less than 5MB');
        return false;
    }
    
    if (!allowedTypes.includes(file.type)) {
        showFieldError(input.id, 'Only JPG, PNG, and PDF files are allowed');
        return false;
    }
    
    clearFieldError(input.id);
    return true;
}

function displayFilePreview(file, area) {
    const placeholder = area.querySelector('.upload-placeholder');
    const preview = area.querySelector('.upload-preview');
    const fileName = preview.querySelector('.file-name');
    const fileSize = preview.querySelector('.file-size');
    const previewImage = preview.querySelector('.preview-image');
    
    // Hide placeholder, show preview
    placeholder.style.display = 'none';
    preview.style.display = 'flex';
    
    // Update file info
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    
    // Show image preview for images
    if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImage.src = e.target.result;
            previewImage.style.display = 'block';
        };
        reader.readAsDataURL(file);
    } else {
        previewImage.style.display = 'none';
    }
}

function removeFile(inputId) {
    const input = document.getElementById(inputId);
    const area = input.closest('.upload-area');
    const placeholder = area.querySelector('.upload-placeholder');
    const preview = area.querySelector('.upload-preview');
    
    input.value = '';
    placeholder.style.display = 'block';
    preview.style.display = 'none';
    
    clearFieldError(inputId);
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Conditional field display
function initializeConditionalFields() {
    toggleWithdrawalFields();
    toggleOtherReasonField();
}

function toggleWithdrawalFields() {
    const withdrawalType = document.getElementById('withdrawal-type').value;
    const bankSection = document.getElementById('bank-section');
    const wireSection = document.getElementById('wire-section');
    const walletSection = document.getElementById('wallet-section');
    const checkSection = document.getElementById('check-section');
    
    // Hide all sections first
    [bankSection, wireSection, walletSection, checkSection].forEach(section => {
        if (section) section.style.display = 'none';
    });
    
    // Show relevant sections based on withdrawal type
    switch (withdrawalType) {
        case 'bank-transfer':
            if (bankSection) bankSection.style.display = 'block';
            setFieldRequired(['account-holder-name', 'bank-name', 'account-number', 'routing-number', 'account-type'], true);
            setFieldRequired(['swift-code', 'wallet-type', 'wallet-address', 'check-payee', 'check-address'], false);
            break;
        case 'wire-transfer':
            if (bankSection) bankSection.style.display = 'block';
            if (wireSection) wireSection.style.display = 'block';
            setFieldRequired(['account-holder-name', 'bank-name', 'account-number', 'swift-code'], true);
            setFieldRequired(['wallet-type', 'wallet-address', 'check-payee', 'check-address'], false);
            break;
        case 'digital-wallet':
            if (walletSection) walletSection.style.display = 'block';
            setFieldRequired(['wallet-type', 'wallet-address'], true);
            setFieldRequired(['account-holder-name', 'bank-name', 'account-number', 'swift-code', 'check-payee', 'check-address'], false);
            break;
        case 'check':
            if (checkSection) checkSection.style.display = 'block';
            setFieldRequired(['check-payee', 'check-address'], true);
            setFieldRequired(['account-holder-name', 'bank-name', 'account-number', 'swift-code', 'wallet-type', 'wallet-address'], false);
            break;
        default:
            setFieldRequired(['account-holder-name', 'bank-name', 'account-number', 'swift-code', 'wallet-type', 'wallet-address', 'check-payee', 'check-address'], false);
    }
}

function toggleOtherReasonField() {
    const reason = document.getElementById('withdrawal-reason').value;
    const otherReasonGroup = document.getElementById('other-reason-group');
    
    if (reason === 'other' && otherReasonGroup) {
        otherReasonGroup.style.display = 'block';
        document.getElementById('other-reason').required = true;
    } else if (otherReasonGroup) {
        otherReasonGroup.style.display = 'none';
        document.getElementById('other-reason').required = false;
    }
}

function setFieldRequired(fieldIds, required) {
    fieldIds.forEach(id => {
        const field = document.getElementById(id);
        if (field) {
            field.required = required;
            if (!required) {
                clearFieldError(id);
            }
        }
    });
}

// Form validation
function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const fieldId = field.id;
    
    if (field.required && !value) {
        showFieldError(fieldId, 'This field is required');
        return false;
    }
    
    // Specific validations
    switch (fieldId) {
        case 'email':
            return validateEmail(value, fieldId);
        case 'phone':
            return validatePhone(value, fieldId);
        case 'account-number-confirm':
            return validateAccountNumberMatch();
        case 'routing-number':
            return validateRoutingNumber(value, fieldId);
        case 'swift-code':
            return validateSwiftCode(value, fieldId);
        case 'withdrawal-amount':
            return validateAmount(value, fieldId);
        default:
            clearFieldError(fieldId);
            return true;
    }
}

function validateEmail(email, fieldId) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFieldError(fieldId, 'Please enter a valid email address');
        return false;
    }
    clearFieldError(fieldId);
    return true;
}

function validatePhone(phone, fieldId) {
    const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(phone)) {
        showFieldError(fieldId, 'Please enter a valid phone number');
        return false;
    }
    clearFieldError(fieldId);
    return true;
}

function validateAccountNumberMatch() {
    const accountNumber = document.getElementById('account-number').value;
    const confirmNumber = document.getElementById('account-number-confirm').value;
    
    if (confirmNumber && accountNumber !== confirmNumber) {
        showFieldError('account-number-confirm', 'Account numbers do not match');
        return false;
    }
    clearFieldError('account-number-confirm');
    return true;
}

function validateRoutingNumber(routing, fieldId) {
    const routingRegex = /^\d{9}$/;
    if (routing && !routingRegex.test(routing)) {
        showFieldError(fieldId, 'Routing number must be 9 digits');
        return false;
    }
    clearFieldError(fieldId);
    return true;
}

function validateSwiftCode(swift, fieldId) {
    const swiftRegex = /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/;
    if (swift && !swiftRegex.test(swift.toUpperCase())) {
        showFieldError(fieldId, 'Please enter a valid SWIFT/BIC code');
        return false;
    }
    clearFieldError(fieldId);
    return true;
}

function validateAmount(amount, fieldId) {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
        showFieldError(fieldId, 'Please enter a valid amount');
        return false;
    }
    if (numAmount > 1000000) {
        showFieldError(fieldId, 'Amount cannot exceed $1,000,000');
        return false;
    }
    clearFieldError(fieldId);
    return true;
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + '-error');
    
    if (field) {
        field.classList.add('error');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + '-error');
    
    if (field) {
        field.classList.remove('error');
    }
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

function clearError(e) {
    clearFieldError(e.target.id);
}

// Auto-save functionality
function enableAutoSave() {
    const formInputs = document.querySelectorAll('input, select, textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('input', debounce(saveFormData, 1000));
    });
    
    // Load saved data
    loadFormData();
}

function saveFormData() {
    const formData = {};
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        if (input.type === 'file') return;
        formData[input.id] = input.value;
    });
    
    localStorage.setItem('kycFormData', JSON.stringify(formData));
}

function loadFormData() {
    const savedData = JSON.parse(localStorage.getItem('kycFormData') || '{}');
    
    Object.keys(savedData).forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && field.type !== 'file') {
            field.value = savedData[fieldId];
        }
    });
    
    // Trigger conditional field updates
    toggleWithdrawalFields();
    toggleOtherReasonField();
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Step navigation
let currentStep = 1;
const totalSteps = 5;

function nextStep(step) {
    if (validateCurrentStep()) {
        showStep(step);
    }
}

function previousStep(step) {
    showStep(step);
}

function goToStep(step) {
    showStep(step);
}

function showStep(step) {
    // Hide all steps
    for (let i = 1; i <= totalSteps; i++) {
        const stepElement = document.getElementById(`step-${i}`);
        const progressStep = document.querySelector(`.step[data-step="${i}"]`);
        
        if (stepElement) {
            stepElement.classList.remove('active');
        }
        
        if (progressStep) {
            progressStep.classList.remove('step--active');
        }
    }
    
    // Show current step
    const currentStepElement = document.getElementById(`step-${step}`);
    const currentProgressStep = document.querySelector(`.step[data-step="${step}"]`);
    
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
    
    if (currentProgressStep) {
        currentProgressStep.classList.add('step--active');
    }
    
    currentStep = step;
    
    // Update review section if on final step
    if (step === 5) {
        updateReviewSection();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function validateCurrentStep() {
    let isValid = true;
    const currentStepElement = document.getElementById(`step-${currentStep}`);
    
    if (currentStepElement) {
        const requiredFields = currentStepElement.querySelectorAll('input[required], select[required]');
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                showFieldError(field.id, 'This field is required');
                isValid = false;
            } else {
                // Validate specific field
                const fakeEvent = { target: field };
                if (!validateField(fakeEvent)) {
                    isValid = false;
                }
            }
        });
        
        // Validate file uploads for document steps
        if (currentStep === 2) {
            const idFrontInput = document.getElementById('id-front');
            const selfieInput = document.getElementById('selfie');
            
            if (!idFrontInput.files.length) {
                showFieldError('id-front', 'Please upload the front of your ID document');
                isValid = false;
            }
            
            if (!selfieInput.files.length) {
                showFieldError('selfie', 'Please upload a selfie with your ID document');
                isValid = false;
            }
        }
        
        if (currentStep === 3) {
            const addressProofInput = document.getElementById('address-proof');
            if (!addressProofInput.files.length) {
                showFieldError('address-proof', 'Please upload proof of address');
                isValid = false;
            }
        }
        
        // Validate withdrawal step checkboxes
        if (currentStep === 4) {
            const requiredCheckboxes = ['bank-account-confirmation', 'withdrawal-terms', 'authorize-withdrawal'];
            requiredCheckboxes.forEach(checkboxId => {
                const checkbox = document.getElementById(checkboxId);
                if (checkbox && !checkbox.checked) {
                    showFieldError(checkboxId, 'You must accept this confirmation');
                    isValid = false;
                }
            });
        }
    }
    
    return isValid;
}

// Review section
function updateReviewSection() {
    updatePersonalReview();
    updateDocumentsReview();
    updateAddressReview();
    updateWithdrawalReview();
}

function updatePersonalReview() {
    const reviewElement = document.getElementById('personal-review');
    const personalData = {
        'First Name': document.getElementById('first-name').value,
        'Last Name': document.getElementById('last-name').value,
        'Date of Birth': document.getElementById('date-of-birth').value,
        'Gender': document.getElementById('gender').value,
        'Nationality': document.getElementById('nationality').value,
        'Phone Number': document.getElementById('phone').value,
        'Email': document.getElementById('email').value,
        'Occupation': document.getElementById('occupation').value
    };
    
    reviewElement.innerHTML = Object.entries(personalData)
        .filter(([key, value]) => value)
        .map(([key, value]) => `
            <div class="review-item">
                <span class="review-label">${key}:</span>
                <span class="review-value">${value}</span>
            </div>
        `).join('');
}

function updateDocumentsReview() {
    const reviewElement = document.getElementById('documents-review');
    const idType = document.getElementById('id-type').value;
    const idFrontFile = document.getElementById('id-front').files[0];
    const idBackFile = document.getElementById('id-back').files[0];
    const selfieFile = document.getElementById('selfie').files[0];
    
    let content = `<div class="review-item">
        <span class="review-label">ID Document Type:</span>
        <span class="review-value">${idType}</span>
    </div>`;
    
    if (idFrontFile) {
        content += `<div class="review-item">
            <span class="review-label">ID Front:</span>
            <span class="review-value">${idFrontFile.name}</span>
        </div>`;
    }
    
    if (idBackFile) {
        content += `<div class="review-item">
            <span class="review-label">ID Back:</span>
            <span class="review-value">${idBackFile.name}</span>
        </div>`;
    }
    
    if (selfieFile) {
        content += `<div class="review-item">
            <span class="review-label">Selfie:</span>
            <span class="review-value">${selfieFile.name}</span>
        </div>`;
    }
    
    reviewElement.innerHTML = content;
}

function updateAddressReview() {
    const reviewElement = document.getElementById('address-review');
    const addressData = {
        'Street Address': document.getElementById('street-address').value,
        'City': document.getElementById('city').value,
        'State/Province': document.getElementById('state').value,
        'Postal Code': document.getElementById('postal-code').value,
        'Country': document.getElementById('country').value
    };
    
    const addressProofFile = document.getElementById('address-proof').files[0];
    
    let content = Object.entries(addressData)
        .filter(([key, value]) => value)
        .map(([key, value]) => `
            <div class="review-item">
                <span class="review-label">${key}:</span>
                <span class="review-value">${value}</span>
            </div>
        `).join('');
    
    if (addressProofFile) {
        content += `<div class="review-item">
            <span class="review-label">Proof of Address:</span>
            <span class="review-value">${addressProofFile.name}</span>
        </div>`;
    }
    
    reviewElement.innerHTML = content;
}

function updateWithdrawalReview() {
    const reviewElement = document.getElementById('withdrawal-review');
    const withdrawalType = document.getElementById('withdrawal-type').value;
    const amount = document.getElementById('withdrawal-amount').value;
    const currency = document.getElementById('currency').value;
    const reason = document.getElementById('withdrawal-reason').value;
    
    let content = `
        <div class="review-item">
            <span class="review-label">Withdrawal Type:</span>
            <span class="review-value">${withdrawalType}</span>
        </div>
        <div class="review-item">
            <span class="review-label">Amount:</span>
            <span class="review-value">${currency} ${amount}</span>
        </div>
        <div class="review-item">
            <span class="review-label">Reason:</span>
            <span class="review-value">${reason}</span>
        </div>
    `;
    
    // Add bank details based on withdrawal type
    if (withdrawalType === 'bank-transfer' || withdrawalType === 'wire-transfer') {
        const bankName = document.getElementById('bank-name').value;
        const accountNumber = document.getElementById('account-number').value;
        content += `
            <div class="review-item">
                <span class="review-label">Bank:</span>
                <span class="review-value">${bankName}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Account Number:</span>
                <span class="review-value">****${accountNumber.slice(-4)}</span>
            </div>
        `;
    }
    
    reviewElement.innerHTML = content;
}

// Form submission
function submitKYC() {
    const finalConfirmation = document.getElementById('final-confirmation');
    
    if (!finalConfirmation.checked) {
        showFieldError('final-confirmation', 'You must confirm the accuracy of all information');
        return;
    }
    
    // Show loading state
    const submitButton = document.querySelector('.btn-success');
    submitButton.classList.add('loading');
    submitButton.disabled = true;
    
    // Simulate API submission
    setTimeout(() => {
        // Save KYC data
        const kycData = collectAllFormData();
        localStorage.setItem('kycSubmission', JSON.stringify(kycData));
        
        // Clear saved form data
        localStorage.removeItem('kycFormData');
        
        // Show success modal
        document.getElementById('success-modal').style.display = 'flex';
        
        submitButton.classList.remove('loading');
        submitButton.disabled = false;
    }, 3000);
}

function collectAllFormData() {
    const formData = {};
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        if (input.type === 'file') {
            if (input.files.length > 0) {
                formData[input.id] = {
                    name: input.files[0].name,
                    size: input.files[0].size,
                    type: input.files[0].type
                };
            }
        } else if (input.type === 'checkbox') {
            formData[input.id] = input.checked;
        } else {
            formData[input.id] = input.value;
        }
    });
    
    formData.submissionDate = new Date().toISOString();
    formData.status = 'pending';
    
    return formData;
}

function goToDashboard() {
    // In a real application, this would redirect to the dashboard
    window.location.href = 'index.html';
}

function logout() {
    localStorage.removeItem('userData');
    localStorage.removeItem('kycFormData');
    localStorage.removeItem('authToken');
    window.location.href = 'auth.php';
}