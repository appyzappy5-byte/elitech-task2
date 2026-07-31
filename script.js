// ===================================
// SummitPass - Premium Trekking Platform
// JavaScript for Authentication & Interactions
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize app
    initAuth();
    initTabs();
    initPasswordToggle();
    initForms();
    initNavigation();
    checkAuthStatus();
});

// ===================================
// Authentication Functions
// ===================================

const STORAGE_KEY = 'summitpass_users';
const SESSION_KEY = 'summitpass_current_user';

function getUsers() {
    const users = localStorage.getItem(STORAGE_KEY);
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function getCurrentUser() {
    const user = localStorage.getItem(SESSION_KEY);
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearCurrentUser() {
    localStorage.removeItem(SESSION_KEY);
}

function initAuth() {
    // Initialize with demo user if no users exist
    const users = getUsers();
    if (users.length === 0) {
        const demoUser = {
            id: Date.now(),
            name: 'Adventure Trekker',
            email: 'demo@summitpass.com',
            password: 'demo123',
            createdAt: new Date().toISOString(),
            points: 350,
            membership: 'Explorer'
        };
        saveUsers([demoUser]);
    }
}

function checkAuthStatus() {
    const currentUser = getCurrentUser();
    if (currentUser) {
        showDashboard(currentUser);
    }
}

function login(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        setCurrentUser(user);
        showNotification('Welcome back, ' + user.name + '!', 'success');
        showDashboard(user);
        return true;
    }
    
    return false;
}

function register(name, email, password) {
    const users = getUsers();
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email already registered' };
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toISOString(),
        points: 0,
        membership: 'Explorer'
    };
    
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);
    
    return { success: true, message: 'Account created successfully!' };
}

function logout() {
    clearCurrentUser();
    hideDashboard();
    showNotification('You have been logged out', 'success');
    
    // Reset forms
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
    
    // Switch to login tab
    switchTab('login');
}

// ===================================
// Dashboard Functions
// ===================================

function showDashboard(user) {
    // Hide auth section, show dashboard
    document.querySelector('.auth').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    
    // Update dashboard content
    document.getElementById('welcomeMessage').textContent = 'Welcome back, ' + user.name + '!';
    document.getElementById('membershipLevel').textContent = user.membership || 'Explorer';
    
    // Scroll to dashboard
    document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
}

function hideDashboard() {
    document.getElementById('dashboard').classList.add('hidden');
    document.querySelector('.auth').classList.remove('hidden');
    
    // Scroll to auth section
    document.querySelector('.auth').scrollIntoView({ behavior: 'smooth' });
}

// ===================================
// Tab Functions
// ===================================

function initTabs() {
    const tabs = document.querySelectorAll('.auth-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            switchTab(tabName);
        });
    });
    
    // Handle switch buttons
    const switchBtns = document.querySelectorAll('.link-btn');
    switchBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.switch;
            switchTab(tabName);
        });
    });
}

function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === tabName) {
            tab.classList.add('active');
        }
    });
    
    // Update forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');
    
    // Clear form errors
    clearFormErrors();
}

// ===================================
// Password Toggle Functions
// ===================================

function initPasswordToggle() {
    const toggleBtns = document.querySelectorAll('.toggle-password');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            this.classList.toggle('visible');
        });
    });
}

// ===================================
// Form Functions
// ===================================

function initForms() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleLogin();
    });
    
    // Register form
    const registerForm = document.getElementById('registerForm');
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleRegister();
    });
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', logout);
    
    // Real-time validation
    const inputs = document.querySelectorAll('input[type="email"], input[type="password"]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        input.addEventListener('input', function() {
            this.classList.remove('error');
            const errorSpan = this.parentElement.querySelector('.form-error');
            if (errorSpan) {
                errorSpan.textContent = '';
            }
        });
    });
}

function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Validate
    let isValid = true;
    
    if (!validateEmail(email)) {
        showFieldError('loginEmail', 'Please enter a valid email');
        isValid = false;
    }
    
    if (password.length < 1) {
        showFieldError('loginPassword', 'Please enter your password');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Attempt login
    if (login(email, password)) {
        // Success handled in login function
    } else {
        showNotification('Invalid email or password', 'error');
        showFieldError('loginEmail', '');
        showFieldError('loginPassword', 'Invalid credentials');
    }
}

function handleRegister() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirm').value;
    
    // Validate
    let isValid = true;
    
    if (name.length < 2) {
        showFieldError('registerName', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    if (!validateEmail(email)) {
        showFieldError('registerEmail', 'Please enter a valid email');
        isValid = false;
    }
    
    if (password.length < 8) {
        showFieldError('registerPassword', 'Password must be at least 8 characters');
        isValid = false;
    }
    
    if (password !== confirm) {
        showFieldError('registerConfirm', 'Passwords do not match');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Attempt registration
    const result = register(name, email, password);
    
    if (result.success) {
        showNotification(result.message, 'success');
        const currentUser = getCurrentUser();
        showDashboard(currentUser);
    } else {
        showNotification(result.message, 'error');
    }
}

function validateField(input) {
    const value = input.value;
    const type = input.type;
    const name = input.name;
    
    if (type === 'email') {
        if (!validateEmail(value)) {
            showFieldError(input.id || input.name, 'Please enter a valid email');
            return false;
        }
    }
    
    if (type === 'password' && name === 'password') {
        if (value.length > 0 && value.length < 8) {
            showFieldError(input.id || input.name, 'Password must be at least 8 characters');
            return false;
        }
    }
    
    return true;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.add('error');
        const errorSpan = field.parentElement.querySelector('.form-error');
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }
}

function clearFormErrors() {
    document.querySelectorAll('.form-group input').forEach(input => {
        input.classList.remove('error');
    });
    document.querySelectorAll('.form-error').forEach(span => {
        span.textContent = '';
    });
}

// ===================================
// Notification Functions
// ===================================

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const messageSpan = notification.querySelector('.notification-message');
    
    // Set type and message
    notification.className = 'notification ' + type;
    messageSpan.textContent = message;
    
    // Show notification
    notification.classList.remove('hidden');
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        hideNotification();
    }, 5000);
}

function hideNotification() {
    const notification = document.getElementById('notification');
    notification.classList.add('hidden');
}

// Close button for notification
document.querySelector('.notification-close').addEventListener('click', hideNotification);

// ===================================
// Navigation Functions
// ===================================

function initNavigation() {
    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    navToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        this.classList.toggle('active');
    });
    
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                
                // Close mobile menu if open
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('.nav');
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
        } else {
            nav.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }
    });
}

// ===================================
// Utility Functions
// ===================================

// Add mobile menu styles dynamically
const mobileStyles = document.createElement('style');
mobileStyles.textContent = `
    @media (max-width: 768px) {
        .nav-links.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(250, 250, 248, 0.98);
            padding: 24px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(5px, -5px);
        }
    }
`;
document.head.appendChild(mobileStyles);
