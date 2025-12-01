<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="KYC Portal - Complete Your Know Your Customer Process">
    <title>KYC Portal - Complete Your Verification | Meer Group</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/kyc.css">
    <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
    <!-- Navigation -->
    <header class="header">
        <nav class="nav">
            <div class="nav__container">
                <h1 class="nav__logo">Meer Group</h1>
                <div class="nav__user">
                    <span class="nav__user-name">Welcome, <span id="user-name">User</span></span>
                    <button class="nav__logout" onclick="logout()">Logout</button>
                </div>
                <button class="nav__toggle" aria-label="Toggle navigation">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    </header>

    <main class="main">
        <!-- KYC Progress Section -->
        <section class="kyc-header">
            <div class="container">
                <h1 class="kyc-title">Complete Your KYC Verification</h1>
                <p class="kyc-subtitle">Please provide the required information and documents to complete your verification process.</p>
                
                <!-- Progress Steps -->
                <div class="progress-steps">
                    <div class="step step--active" data-step="1">
                        <div class="step__number">1</div>
                        <div class="step__label">Personal Info</div>
                    </div>
                    <div class="step" data-step="2">
                        <div class="step__number">2</div>
                        <div class="step__label">Identity Documents</div>
                    </div>
                    <div class="step" data-step="3">
                        <div class="step__number">3</div>
                        <div class="step__label">Address Verification</div>
                    </div>
                    <div class="step" data-step="4">
                        <div class="step__number">4</div>
                        <div class="step__label">Withdrawal Setup</div>
                    </div>
                    <div class="step" data-step="5">
                        <div class="step__number">5</div>
                        <div class="step__label">Review & Submit</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- KYC Form Container -->
        <section class="kyc-form-section">
            <div class="container">
                <div class="kyc-form-container">
                    <!-- Step 1: Personal Information -->
                    <div id="step-1" class="kyc-step active">
                        <div class="step-header">
                            <h2>Personal Information</h2>
                            <p>Please provide your personal details as they appear on your official documents.</p>
                        </div>
                        
                        <form class="kyc-form" id="personal-form">
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="first-name" class="form-label">First Name *</label>
                                    <input type="text" id="first-name" class="form-input" required>
                                    <span class="form-error" id="first-name-error"></span>
                                </div>
                                <div class="form-group">
                                    <label for="middle-name" class="form-label">Middle Name</label>
                                    <input type="text" id="middle-name" class="form-input">
                                </div>
                                <div class="form-group">
                                    <label for="last-name" class="form-label">Last Name *</label>
                                    <input type="text" id="last-name" class="form-input" required>
                                    <span class="form-error" id="last-name-error"></span>
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="date-of-birth" class="form-label">Date of Birth *</label>
                                    <input type="date" id="date-of-birth" class="form-input" required>
                                    <span class="form-error" id="date-of-birth-error"></span>
                                </div>
                                <div class="form-group">
                                    <label for="gender" class="form-label">Gender *</label>
                                    <select id="gender" class="form-input" required>
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                        <option value="prefer-not-to-say">Prefer not to say</option>
                                    </select>
                                    <span class="form-error" id="gender-error"></span>
                                </div>
                                <div class="form-group">
                                    <label for="nationality" class="form-label">Nationality *</label>
                                    <select id="nationality" class="form-input" required>
                                        <option value="">Select Nationality</option>
                                        <option value="US">United States</option>
                                        <option value="CA">Canada</option>
                                        <option value="GB">United Kingdom</option>
                                        <option value="AU">Australia</option>
                                        <option value="DE">Germany</option>
                                        <option value="FR">France</option>
                                        <option value="IN">India</option>
                                        <option value="AE">United Arab Emirates</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <span class="form-error" id="nationality-error"></span>
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="phone" class="form-label">Phone Number *</label>
                                    <input type="tel" id="phone" class="form-input" required>
                                    <span class="form-error" id="phone-error"></span>
                                </div>
                                <div class="form-group">
                                    <label for="email" class="form-label">Email Address *</label>
                                    <input type="email" id="email" class="form-input" required readonly>
                                    <span class="form-help">This is your registered email address</span>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="occupation" class="form-label">Occupation *</label>
                                <input type="text" id="occupation" class="form-input" required>
                                <span class="form-error" id="occupation-error"></span>
                            </div>

                            <div class="step-navigation">
                                <button type="button" class="btn btn-primary" onclick="nextStep(2)">Continue</button>
                            </div>
                        </form>
                    </div>

                    <!-- Step 2: Identity Documents -->
                    <div id="step-2" class="kyc-step">
                        <div class="step-header">
                            <h2>Identity Documents</h2>
                            <p>Please upload clear photos of your government-issued ID documents.</p>
                        </div>
                        
                        <form class="kyc-form" id="documents-form">
                            <div class="document-section">
                                <h3>Primary Identity Document *</h3>
                                <div class="form-group">
                                    <label for="id-type" class="form-label">Document Type *</label>
                                    <select id="id-type" class="form-input" required>
                                        <option value="">Select Document Type</option>
                                        <option value="passport">Passport</option>
                                        <option value="driver-license">Driver's License</option>
                                        <option value="national-id">National ID Card</option>
                                        <option value="state-id">State ID Card</option>
                                    </select>
                                    <span class="form-error" id="id-type-error"></span>
                                </div>

                                <div class="upload-section">
                                    <div class="upload-group">
                                        <label class="upload-label">Front Side of Document *</label>
                                        <div class="upload-area" id="id-front-upload">
                                            <div class="upload-placeholder">
                                                <div class="upload-icon">📄</div>
                                                <p>Drag and drop your document or <span class="upload-link">browse files</span></p>
                                                <p class="upload-help">Supported formats: JPG, PNG, PDF (Max 5MB)</p>
                                            </div>
                                            <input type="file" class="upload-input" id="id-front" accept=".jpg,.jpeg,.png,.pdf">
                                            <div class="upload-preview" style="display: none;">
                                                <img class="preview-image" alt="Document preview">
                                                <div class="upload-info">
                                                    <span class="file-name"></span>
                                                    <span class="file-size"></span>
                                                </div>
                                                <button type="button" class="upload-remove" onclick="removeFile('id-front')">×</button>
                                            </div>
                                        </div>
                                        <span class="form-error" id="id-front-error"></span>
                                    </div>

                                    <div class="upload-group">
                                        <label class="upload-label">Back Side of Document</label>
                                        <div class="upload-area" id="id-back-upload">
                                            <div class="upload-placeholder">
                                                <div class="upload-icon">📄</div>
                                                <p>Drag and drop your document or <span class="upload-link">browse files</span></p>
                                                <p class="upload-help">Required for Driver's License and National ID</p>
                                            </div>
                                            <input type="file" class="upload-input" id="id-back" accept=".jpg,.jpeg,.png,.pdf">
                                            <div class="upload-preview" style="display: none;">
                                                <img class="preview-image" alt="Document preview">
                                                <div class="upload-info">
                                                    <span class="file-name"></span>
                                                    <span class="file-size"></span>
                                                </div>
                                                <button type="button" class="upload-remove" onclick="removeFile('id-back')">×</button>
                                            </div>
                                        </div>
                                        <span class="form-error" id="id-back-error"></span>
                                    </div>
                                </div>
                            </div>

                            <div class="document-section">
                                <h3>Selfie Verification *</h3>
                                <p class="section-description">Please take a selfie holding your primary identity document next to your face.</p>
                                
                                <div class="upload-group">
                                    <div class="upload-area selfie-upload" id="selfie-upload">
                                        <div class="upload-placeholder">
                                            <div class="upload-icon">🤳</div>
                                            <p>Take a selfie or <span class="upload-link">browse files</span></p>
                                            <p class="upload-help">Hold your ID next to your face</p>
                                        </div>
                                        <input type="file" class="upload-input" id="selfie" accept=".jpg,.jpeg,.png" capture="user">
                                        <div class="upload-preview" style="display: none;">
                                            <img class="preview-image" alt="Selfie preview">
                                            <div class="upload-info">
                                                <span class="file-name"></span>
                                                <span class="file-size"></span>
                                            </div>
                                            <button type="button" class="upload-remove" onclick="removeFile('selfie')">×</button>
                                        </div>
                                    </div>
                                    <span class="form-error" id="selfie-error"></span>
                                </div>
                            </div>

                            <div class="step-navigation">
                                <button type="button" class="btn btn-secondary" onclick="previousStep(1)">Previous</button>
                                <button type="button" class="btn btn-primary" onclick="nextStep(3)">Continue</button>
                            </div>
                        </form>
                    </div>

                    <!-- Step 3: Address Verification -->
                    <div id="step-3" class="kyc-step">
                        <div class="step-header">
                            <h2>Address Verification</h2>
                            <p>Please provide your current address and upload a proof of address document.</p>
                        </div>
                        
                        <form class="kyc-form" id="address-form">
                            <div class="address-section">
                                <h3>Current Address</h3>
                                <div class="form-group">
                                    <label for="street-address" class="form-label">Street Address *</label>
                                    <input type="text" id="street-address" class="form-input" required>
                                    <span class="form-error" id="street-address-error"></span>
                                </div>

                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="city" class="form-label">City *</label>
                                        <input type="text" id="city" class="form-input" required>
                                        <span class="form-error" id="city-error"></span>
                                    </div>
                                    <div class="form-group">
                                        <label for="state" class="form-label">State/Province *</label>
                                        <input type="text" id="state" class="form-input" required>
                                        <span class="form-error" id="state-error"></span>
                                    </div>
                                    <div class="form-group">
                                        <label for="postal-code" class="form-label">Postal Code *</label>
                                        <input type="text" id="postal-code" class="form-input" required>
                                        <span class="form-error" id="postal-code-error"></span>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="country" class="form-label">Country *</label>
                                    <select id="country" class="form-input" required>
                                        <option value="">Select Country</option>
                                        <option value="US">United States</option>
                                        <option value="CA">Canada</option>
                                        <option value="GB">United Kingdom</option>
                                        <option value="AU">Australia</option>
                                        <option value="DE">Germany</option>
                                        <option value="FR">France</option>
                                        <option value="IN">India</option>
                                        <option value="AE">United Arab Emirates</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <span class="form-error" id="country-error"></span>
                                </div>
                            </div>

                            <div class="document-section">
                                <h3>Proof of Address *</h3>
                                <p class="section-description">Upload a recent utility bill, bank statement, or official government document showing your current address (not older than 3 months).</p>
                                
                                <div class="upload-group">
                                    <div class="upload-area" id="address-proof-upload">
                                        <div class="upload-placeholder">
                                            <div class="upload-icon">🏠</div>
                                            <p>Drag and drop your document or <span class="upload-link">browse files</span></p>
                                            <p class="upload-help">Utility bill, bank statement, or government document</p>
                                        </div>
                                        <input type="file" class="upload-input" id="address-proof" accept=".jpg,.jpeg,.png,.pdf">
                                        <div class="upload-preview" style="display: none;">
                                            <img class="preview-image" alt="Address proof preview">
                                            <div class="upload-info">
                                                <span class="file-name"></span>
                                                <span class="file-size"></span>
                                            </div>
                                            <button type="button" class="upload-remove" onclick="removeFile('address-proof')">×</button>
                                        </div>
                                    </div>
                                    <span class="form-error" id="address-proof-error"></span>
                                </div>
                            </div>

                            <div class="step-navigation">
                                <button type="button" class="btn btn-secondary" onclick="previousStep(2)">Previous</button>
                                <button type="button" class="btn btn-primary" onclick="nextStep(4)">Continue</button>
                            </div>
                        </form>
                    </div>

                    <!-- Step 4: Withdrawal Setup -->
                    <div id="step-4" class="kyc-step">
                        <div class="step-header">
                            <h2>Withdrawal Setup</h2>
                            <p>Please provide your banking information and withdrawal preferences for future transactions.</p>
                        </div>
                        
                        <form class="kyc-form" id="withdrawal-form">
                            <!-- Withdrawal Request Information -->
                            <div class="withdrawal-section">
                                <h3>Withdrawal Request Information</h3>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="withdrawal-type" class="form-label">Withdrawal Type *</label>
                                        <select id="withdrawal-type" class="form-input" required onchange="toggleWithdrawalFields()">
                                            <option value="">Select Withdrawal Type</option>
                                            <option value="bank-transfer">Bank Transfer</option>
                                            <option value="wire-transfer">Wire Transfer</option>
                                            <option value="check">Check</option>
                                            <option value="digital-wallet">Digital Wallet</option>
                                        </select>
                                        <span class="form-error" id="withdrawal-type-error"></span>
                                    </div>
                                    <div class="form-group">
                                        <label for="withdrawal-amount" class="form-label">Requested Amount *</label>
                                        <div class="input-with-currency">
                                            <select id="currency" class="currency-select">
                                                <option value="USD">USD</option>
                                                <option value="EUR">EUR</option>
                                                <option value="GBP">GBP</option>
                                                <option value="AED">AED</option>
                                                <option value="CAD">CAD</option>
                                            </select>
                                            <input type="number" id="withdrawal-amount" class="form-input" step="0.01" min="0" required>
                                        </div>
                                        <span class="form-error" id="withdrawal-amount-error"></span>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="withdrawal-reason" class="form-label">Reason for Withdrawal *</label>
                                    <select id="withdrawal-reason" class="form-input" required>
                                        <option value="">Select Reason</option>
                                        <option value="investment-returns">Investment Returns</option>
                                        <option value="profit-distribution">Profit Distribution</option>
                                        <option value="capital-withdrawal">Capital Withdrawal</option>
                                        <option value="emergency-funds">Emergency Funds</option>
                                        <option value="account-closure">Account Closure</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <span class="form-error" id="withdrawal-reason-error"></span>
                                </div>

                                <div class="form-group" id="other-reason-group" style="display: none;">
                                    <label for="other-reason" class="form-label">Please specify other reason</label>
                                    <textarea id="other-reason" class="form-input" rows="3" placeholder="Please provide details about your withdrawal reason"></textarea>
                                </div>

                                <div class="form-group">
                                    <label for="withdrawal-date" class="form-label">Preferred Withdrawal Date</label>
                                    <input type="date" id="withdrawal-date" class="form-input" min="" onload="setMinDate()">
                                    <span class="form-help">Leave blank for immediate processing</span>
                                </div>
                            </div>

                            <!-- Bank Account Information -->
                            <div class="bank-section" id="bank-section">
                                <h3>Banking Information</h3>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="account-holder-name" class="form-label">Account Holder Name *</label>
                                        <input type="text" id="account-holder-name" class="form-input" required>
                                        <span class="form-help">Must match your verified identity</span>
                                        <span class="form-error" id="account-holder-name-error"></span>
                                    </div>
                                    <div class="form-group">
                                        <label for="bank-name" class="form-label">Bank Name *</label>
                                        <input type="text" id="bank-name" class="form-input" required>
                                        <span class="form-error" id="bank-name-error"></span>
                                    </div>
                                </div>

                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="account-number" class="form-label">Account Number *</label>
                                        <input type="text" id="account-number" class="form-input" required>
                                        <span class="form-error" id="account-number-error"></span>
                                    </div>
                                    <div class="form-group">
                                        <label for="account-number-confirm" class="form-label">Confirm Account Number *</label>
                                        <input type="text" id="account-number-confirm" class="form-input" required>
                                        <span class="form-error" id="account-number-confirm-error"></span>
                                    </div>
                                </div>

                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="routing-number" class="form-label">Routing Number / Sort Code *</label>
                                        <input type="text" id="routing-number" class="form-input" required>
                                        <span class="form-help">9-digit routing number for US banks or sort code for UK banks</span>
                                        <span class="form-error" id="routing-number-error"></span>
                                    </div>
                                    <div class="form-group">
                                        <label for="account-type" class="form-label">Account Type *</label>
                                        <select id="account-type" class="form-input" required>
                                            <option value="">Select Account Type</option>
                                            <option value="checking">Checking</option>
                                            <option value="savings">Savings</option>
                                            <option value="business">Business</option>
                                        </select>
                                        <span class="form-error" id="account-type-error"></span>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="bank-branch" class="form-label">Bank Branch</label>
                                    <input type="text" id="bank-branch" class="form-input" placeholder="Branch name or address">
                                </div>
                            </div>

                            <!-- Wire Transfer Information -->
                            <div class="wire-section" id="wire-section" style="display: none;">
                                <h3>International Wire Transfer Information</h3>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="swift-code" class="form-label">SWIFT/BIC Code *</label>
                                        <input type="text" id="swift-code" class="form-input">
                                        <span class="form-help">Required for international transfers</span>
                                        <span class="form-error" id="swift-code-error"></span>
                                    </div>
                                    <div class="form-group">
                                        <label for="iban" class="form-label">IBAN</label>
                                        <input type="text" id="iban" class="form-input">
                                        <span class="form-help">International Bank Account Number</span>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="intermediary-bank" class="form-label">Intermediary Bank (if required)</label>
                                    <input type="text" id="intermediary-bank" class="form-input" placeholder="Intermediary bank name and SWIFT code">
                                </div>
                            </div>

                            <!-- Digital Wallet Information -->
                            <div class="wallet-section" id="wallet-section" style="display: none;">
                                <h3>Digital Wallet Information</h3>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="wallet-type" class="form-label">Wallet Type *</label>
                                        <select id="wallet-type" class="form-input">
                                            <option value="">Select Wallet Type</option>
                                            <option value="paypal">PayPal</option>
                                            <option value="skrill">Skrill</option>
                                            <option value="neteller">Neteller</option>
                                            <option value="crypto">Cryptocurrency Wallet</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <span class="form-error" id="wallet-type-error"></span>
                                    </div>
                                    <div class="form-group">
                                        <label for="wallet-address" class="form-label">Wallet Address/Email *</label>
                                        <input type="text" id="wallet-address" class="form-input">
                                        <span class="form-help">Email address for PayPal/Skrill or wallet address for crypto</span>
                                        <span class="form-error" id="wallet-address-error"></span>
                                    </div>
                                </div>
                            </div>

                            <!-- Check Information -->
                            <div class="check-section" id="check-section" style="display: none;">
                                <h3>Check Delivery Information</h3>
                                
                                <div class="form-group">
                                    <label for="check-payee" class="form-label">Check Payee Name *</label>
                                    <input type="text" id="check-payee" class="form-input">
                                    <span class="form-help">Name to be printed on the check</span>
                                    <span class="form-error" id="check-payee-error"></span>
                                </div>

                                <div class="form-group">
                                    <label for="check-address" class="form-label">Mailing Address *</label>
                                    <textarea id="check-address" class="form-input" rows="3" placeholder="Full mailing address for check delivery"></textarea>
                                    <span class="form-error" id="check-address-error"></span>
                                </div>
                            </div>

                            <!-- Additional Information -->
                            <div class="additional-section">
                                <h3>Additional Information</h3>
                                
                                <div class="form-group">
                                    <label for="reference-number" class="form-label">Reference/Transaction Number</label>
                                    <input type="text" id="reference-number" class="form-input" placeholder="Your internal reference number (optional)">
                                    <span class="form-help">For your records</span>
                                </div>

                                <div class="form-group">
                                    <label for="special-instructions" class="form-label">Special Instructions</label>
                                    <textarea id="special-instructions" class="form-input" rows="3" placeholder="Any special instructions for processing your withdrawal"></textarea>
                                </div>

                                <div class="form-group">
                                    <label for="contact-method" class="form-label">Preferred Contact Method for Updates</label>
                                    <select id="contact-method" class="form-input">
                                        <option value="email">Email</option>
                                        <option value="phone">Phone</option>
                                        <option value="sms">SMS</option>
                                        <option value="app">In-App Notification</option>
                                    </select>
                                </div>
                            </div>

                            <!-- Tax Information -->
                            <div class="tax-section">
                                <h3>Tax Information</h3>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="tax-id" class="form-label">Tax ID Number (SSN/TIN)</label>
                                        <input type="text" id="tax-id" class="form-input" placeholder="XXX-XX-XXXX">
                                        <span class="form-help">Required for tax reporting purposes</span>
                                    </div>
                                    <div class="form-group">
                                        <label for="tax-country" class="form-label">Tax Residency Country *</label>
                                        <select id="tax-country" class="form-input" required>
                                            <option value="">Select Country</option>
                                            <option value="US">United States</option>
                                            <option value="CA">Canada</option>
                                            <option value="GB">United Kingdom</option>
                                            <option value="AU">Australia</option>
                                            <option value="DE">Germany</option>
                                            <option value="FR">France</option>
                                            <option value="IN">India</option>
                                            <option value="AE">United Arab Emirates</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <span class="form-error" id="tax-country-error"></span>
                                    </div>
                                </div>

                                <div class="checkbox-group">
                                    <label class="checkbox-container">
                                        <input type="checkbox" id="tax-withholding">
                                        <span class="checkmark"></span>
                                        I understand that taxes may be withheld according to applicable regulations
                                    </label>
                                </div>
                            </div>

                            <!-- Confirmations -->
                            <div class="confirmation-section">
                                <h3>Confirmations</h3>
                                
                                <div class="checkbox-group">
                                    <label class="checkbox-container">
                                        <input type="checkbox" id="bank-account-confirmation" required>
                                        <span class="checkmark"></span>
                                        I confirm that the bank account information provided belongs to me and matches my verified identity
                                    </label>
                                    <span class="form-error" id="bank-account-confirmation-error"></span>
                                </div>

                                <div class="checkbox-group">
                                    <label class="checkbox-container">
                                        <input type="checkbox" id="withdrawal-terms" required>
                                        <span class="checkmark"></span>
                                        I acknowledge that withdrawal processing may take 3-5 business days and fees may apply
                                    </label>
                                    <span class="form-error" id="withdrawal-terms-error"></span>
                                </div>

                                <div class="checkbox-group">
                                    <label class="checkbox-container">
                                        <input type="checkbox" id="authorize-withdrawal" required>
                                        <span class="checkmark"></span>
                                        I authorize Meer Group to process this withdrawal request and transfer funds to the specified account
                                    </label>
                                    <span class="form-error" id="authorize-withdrawal-error"></span>
                                </div>
                            </div>

                            <div class="step-navigation">
                                <button type="button" class="btn btn-secondary" onclick="previousStep(3)">Previous</button>
                                <button type="button" class="btn btn-primary" onclick="nextStep(5)">Continue</button>
                            </div>
                        </form>
                    </div>

                    <!-- Step 5: Review & Submit -->
                    <div id="step-5" class="kyc-step">
                        <div class="step-header">
                            <h2>Review & Submit</h2>
                            <p>Please review all the information and documents you've provided before submitting your KYC application.</p>
                        </div>
                        
                        <div class="review-section">
                            <div class="review-card">
                                <h3>Personal Information</h3>
                                <div class="review-content" id="personal-review">
                                    <!-- Content will be populated by JavaScript -->
                                </div>
                                <button type="button" class="review-edit" onclick="goToStep(1)">Edit</button>
                            </div>

                            <div class="review-card">
                                <h3>Identity Documents</h3>
                                <div class="review-content" id="documents-review">
                                    <!-- Content will be populated by JavaScript -->
                                </div>
                                <button type="button" class="review-edit" onclick="goToStep(2)">Edit</button>
                            </div>

                            <div class="review-card">
                                <h3>Address Information</h3>
                                <div class="review-content" id="address-review">
                                    <!-- Content will be populated by JavaScript -->
                                </div>
                                <button type="button" class="review-edit" onclick="goToStep(3)">Edit</button>
                            </div>

                            <div class="review-card">
                                <h3>Withdrawal Setup</h3>
                                <div class="review-content" id="withdrawal-review">
                                    <!-- Content will be populated by JavaScript -->
                                </div>
                                <button type="button" class="review-edit" onclick="goToStep(4)">Edit</button>
                            </div>
                        </div>

                        <div class="final-confirmation">
                            <label class="checkbox-container">
                                <input type="checkbox" id="final-confirmation" required>
                                <span class="checkmark"></span>
                                I confirm that all the information and documents provided are accurate and authentic. I understand that providing false information may result in account termination and that my withdrawal setup will be used for future transactions.
                            </label>
                            <span class="form-error" id="confirmation-error"></span>
                        </div>

                        <div class="step-navigation">
                            <button type="button" class="btn btn-secondary" onclick="previousStep(4)">Previous</button>
                            <button type="button" class="btn btn-success" onclick="submitKYC()">
                                <span class="button-text">Submit KYC Application</span>
                                <span class="button-loader"></span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Success Modal -->
    <div id="success-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>KYC Application Submitted Successfully!</h2>
            </div>
            <div class="modal-body">
                <div class="success-icon">✅</div>
                <p>Thank you for submitting your KYC application. Your documents are now being reviewed by our compliance team.</p>
                <div class="next-steps">
                    <h4>What happens next?</h4>
                    <ul>
                        <li>Our team will review your documents within 2-3 business days</li>
                        <li>You'll receive email notifications about the status of your application</li>
                        <li>Once approved, you'll have full access to all platform features</li>
                    </ul>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" onclick="goToDashboard()">Go to Dashboard</button>
            </div>
        </div>
    </div>

    <script src="js/kyc.js"></script>
</body>
</html>