// Global variables
let currentView = 'grid';

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize role selection page functionality
    if (document.querySelector('.role-selection-page')) {
        initializeRoleSelection();
    }

    // Initialize signup page functionality
    if (document.querySelector('.signup-page')) {
        initializeSignup();
    }

    // Initialize login page functionality
    if (document.querySelector('.login-page')) {
        initializeLogin();
    }

    // Initialize courses page functionality
    if (document.querySelector('.courses-page')) {
        initializeCourses();
    }

    // Initialize dashboard functionality
    if (document.querySelector('.dashboard-page')) {
        initializeDashboard();
    }

    // Initialize provider dashboard functionality
    if (document.querySelector('.provider-dashboard')) {
        initializeProviderDashboard();
    }

    // Initialize common functionality
    initializeCommon();
}

// Role Selection Functions
function initializeRoleSelection() {
    console.log('Initializing role selection...');

    // Add click handlers for role cards
    const roleCards = document.querySelectorAll('.role-card');
    console.log('Found role cards:', roleCards.length);

    roleCards.forEach((card, index) => {
        console.log(`Adding click handler to card ${index}:`, card.className);
        card.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Card clicked:', card.className);
            const isProvider = card.classList.contains('provider-card');
            selectRole(isProvider ? 'provider' : 'seeker');
        });

        // Also add click handlers to buttons inside cards
        const button = card.querySelector('.role-btn');
        if (button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Button clicked:', button.className);
                const isProvider = card.classList.contains('provider-card');
                selectRole(isProvider ? 'provider' : 'seeker');
            });
        }
    });

    // Add floating animation to background shapes
    animateBackgroundShapes();

    // Initialize chatbot
    initializeChatbot();
}

// Make selectRole function globally available
window.selectRole = selectRole;

// Test function availability
console.log('selectRole function available:', typeof window.selectRole);
console.log('Script loaded successfully');

// Add event listeners with a delay to ensure DOM is ready
setTimeout(function() {
    console.log('Adding event listeners with timeout');

    const providerCard = document.querySelector('.provider-card');
    const seekerCard = document.querySelector('.seeker-card');

    console.log('Provider card found:', !!providerCard);
    console.log('Seeker card found:', !!seekerCard);

    if (providerCard) {
        providerCard.style.border = '2px solid red'; // Visual debug
        providerCard.onclick = function(e) {
            console.log('Provider card clicked via onclick!');
            selectRole('provider');
            return false;
        };

        providerCard.addEventListener('click', function(e) {
            console.log('Provider card clicked via addEventListener!');
            selectRole('provider');
        }, true);
    }

    if (seekerCard) {
        seekerCard.style.border = '2px solid blue'; // Visual debug
        seekerCard.onclick = function(e) {
            console.log('Seeker card clicked via onclick!');
            selectRole('seeker');
            return false;
        };

        seekerCard.addEventListener('click', function(e) {
            console.log('Seeker card clicked via addEventListener!');
            selectRole('seeker');
        }, true);
    }
}, 1000);

function selectRole(role) {
    console.log('selectRole called with:', role);
    alert('Role selected: ' + role); // Debug alert

    // Simple immediate redirect for testing
    if (role === 'provider') {
        console.log('Redirecting to provider signup');
        window.location.href = 'provider-signup.html';
    } else if (role === 'seeker') {
        console.log('Redirecting to student signup');
        window.location.href = 'student-signup.html';
    } else {
        console.log('Unknown role:', role);
        alert('Unknown role: ' + role);
    }
}

function animateBackgroundShapes() {
    const shapes = document.querySelectorAll('.floating-shape');
    shapes.forEach((shape, index) => {
        shape.style.animationDelay = `${index * 2}s`;
    });
}

// Signup Page Functions
function initializeSignup() {
    const signupForm = document.getElementById('providerSignupForm') ||
                     document.getElementById('studentSignupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Add floating animation to elements
    animateFloatingElements();

    // Initialize chatbot
    initializeChatbot();

    // Initialize password strength indicator
    initializePasswordStrength();
}

function handleSignup(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Validate form
    if (!validateSignupForm(data)) {
        return;
    }

    // Show loading state
    showSignupLoadingState();

    // Simulate signup process
    setTimeout(() => {
        hideSignupLoadingState();
        showSignupSuccessModal();

        // Store user data (in real app, this would be sent to server)
        localStorage.setItem('userData', JSON.stringify({
            name: `${data.firstName} ${data.lastName}`,
            email: data.email,
            role: e.target.id.includes('provider') ? 'provider' : 'student',
            interests: data.interests || data.expertise,
            level: data.level || data.experience
        }));

    }, 2000);
}

function validateSignupForm(data) {
    // Check required fields
    if (!data.firstName || !data.lastName || !data.email || !data.password) {
        showNotification('Please fill in all required fields', 'error');
        return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }

    // Check password strength
    if (data.password.length < 8) {
        showNotification('Password must be at least 8 characters long', 'error');
        return false;
    }

    // Check password confirmation
    if (data.password !== data.confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return false;
    }

    // Check terms agreement
    if (!document.getElementById('terms').checked) {
        showNotification('Please agree to the Terms of Service', 'error');
        return false;
    }

    return true;
}

function showSignupLoadingState() {
    const signupBtn = document.querySelector('.signup-btn');
    if (signupBtn) {
        signupBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
        signupBtn.disabled = true;
    }
}

function hideSignupLoadingState() {
    const signupBtn = document.querySelector('.signup-btn');
    if (signupBtn) {
        const isProvider = signupBtn.classList.contains('provider-btn');
        signupBtn.innerHTML = `<span>Create ${isProvider ? 'Provider' : 'Student'} Account</span><i class="fas fa-arrow-right"></i>`;
        signupBtn.disabled = false;
    }
}

function showSignupSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
    }

    // Redirect based on user type
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    if (userData.role === 'provider') {
        window.location.href = 'provider-dashboard.html';
    } else {
        window.location.href = 'dashboard.html';
    }
}

function initializePasswordStrength() {
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        if (input.name === 'password') {
            input.addEventListener('input', checkPasswordStrength);
        }
    });
}

function checkPasswordStrength(e) {
    const password = e.target.value;
    const strength = calculatePasswordStrength(password);

    // You could add a visual password strength indicator here
    // For now, we'll just validate on form submission
}

function calculatePasswordStrength(password) {
    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    return strength;
}

function togglePassword(fieldId) {
    const passwordInput = document.getElementById(fieldId);
    const toggleIcon = document.querySelector(`#${fieldId} + .toggle-password i`);

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Login Page Functions
function initializeLogin() {
    const loginForm = document.getElementById('loginForm') ||
                     document.getElementById('providerLoginForm') ||
                     document.getElementById('studentLoginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Add floating animation to elements
    animateFloatingElements();

    // Initialize chatbot
    initializeChatbot();
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simple validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Determine login type based on form ID
    const formId = e.target.id;
    let redirectUrl = 'dashboard.html'; // default for student

    if (formId === 'providerLoginForm') {
        redirectUrl = 'provider-dashboard.html';
    }

    // Simulate login process
    showLoadingState();

    setTimeout(() => {
        hideLoadingState();
        showSuccessModal();

        // Redirect to appropriate dashboard after 2 seconds
        setTimeout(() => {
            window.location.href = redirectUrl;
        }, 2000);
    }, 1500);
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'block';
        
        // Auto close modal after 3 seconds
        setTimeout(() => {
            modal.style.display = 'none';
        }, 3000);
    }
}

function showLoadingState() {
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
        loginBtn.disabled = true;
    }
}

function hideLoadingState() {
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.innerHTML = '<span>Sign In</span><i class="fas fa-arrow-right"></i>';
        loginBtn.disabled = false;
    }
}

function animateFloatingElements() {
    const elements = document.querySelectorAll('.element');
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 1.5}s`;
    });
}

function showSignupForm() {
    showNotification('Signup form would open here', 'info');
}

// Courses Page Functions
function initializeCourses() {
    // Initialize view toggle
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', () => toggleView(btn.dataset.view));
    });

    // Initialize filters
    initializeFilters();

    // Initialize search
    const searchInput = document.getElementById('courseSearch');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }

    // Initialize course interactions
    initializeCourseInteractions();

    // Initialize chatbot
    initializeChatbot();
}

function toggleView(view) {
    currentView = view;
    const coursesGrid = document.getElementById('coursesGrid');
    const viewButtons = document.querySelectorAll('.view-btn');
    
    // Update button states
    viewButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });
    
    // Update grid class
    if (view === 'list') {
        coursesGrid.classList.add('list-view');
    } else {
        coursesGrid.classList.remove('list-view');
    }
}

function initializeFilters() {
    const filters = ['categoryFilter', 'levelFilter', 'durationFilter', 'priceFilter'];
    
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', handleFilterChange);
        }
    });
}

function handleFilterChange() {
    const category = document.getElementById('categoryFilter').value;
    const level = document.getElementById('levelFilter').value;
    const duration = document.getElementById('durationFilter').value;
    const price = document.getElementById('priceFilter').value;
    
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        const cardCategory = card.dataset.category;
        const cardLevel = card.dataset.level;
        const cardDuration = card.dataset.duration;
        const cardPrice = card.dataset.price;
        
        const matchesCategory = !category || cardCategory === category;
        const matchesLevel = !level || cardLevel === level;
        const matchesDuration = !duration || cardDuration === duration;
        const matchesPrice = !price || cardPrice === price;
        
        if (matchesCategory && matchesLevel && matchesDuration && matchesPrice) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
    
    // Update results count
    updateResultsCount();
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    
    updateResultsCount();
}

function updateResultsCount() {
    const visibleCards = document.querySelectorAll('.course-card[style*="block"], .course-card:not([style*="none"])');
    const count = visibleCards.length;
    
    // You could add a results counter element here
    console.log(`Showing ${count} courses`);
}

function initializeCourseInteractions() {
    // Enroll button clicks
    const enrollButtons = document.querySelectorAll('.enroll-btn');
    enrollButtons.forEach(btn => {
        btn.addEventListener('click', handleEnrollClick);
    });
    
    // Preview button clicks
    const previewButtons = document.querySelectorAll('.preview-btn');
    previewButtons.forEach(btn => {
        btn.addEventListener('click', handlePreviewClick);
    });
    
    // Load more button
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', handleLoadMore);
    }
}

function handleEnrollClick(e) {
    const courseCard = e.target.closest('.course-card');
    const courseTitle = courseCard.querySelector('h3').textContent;
    
    showNotification(`Enrolled in "${courseTitle}"!`, 'success');
    
    // Update button state
    e.target.innerHTML = '<i class="fas fa-check"></i> Enrolled';
    e.target.style.background = 'var(--success-color)';
    e.target.disabled = true;
}

function handlePreviewClick(e) {
    const courseCard = e.target.closest('.course-card');
    const courseTitle = courseCard.querySelector('h3').textContent;
    
    showNotification(`Opening preview for "${courseTitle}"`, 'info');
}

function handleLoadMore() {
    const loadMoreBtn = document.querySelector('.load-more-btn');
    loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    
    // Simulate loading
    setTimeout(() => {
        loadMoreBtn.innerHTML = '<i class="fas fa-plus"></i> Load More Courses';
        showNotification('More courses loaded!', 'success');
    }, 1500);
}

// Dashboard Functions
function initializeDashboard() {
    // Initialize progress animations
    animateProgressBars();

    // Initialize course card interactions
    const playButtons = document.querySelectorAll('.play-button');
    playButtons.forEach(btn => {
        btn.addEventListener('click', handlePlayClick);
    });

    // Initialize chatbot
    initializeChatbot();
}

function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

function handlePlayClick(e) {
    const courseCard = e.target.closest('.progress-card');
    const courseTitle = courseCard.querySelector('h3').textContent;
    
    showNotification(`Continuing "${courseTitle}"`, 'info');
}

// Common Functions
function initializeCommon() {
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('successModal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Initialize smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    return colors[type] || colors.info;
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

// Chatbot Functions
let chatbotOpen = false;
let chatbotResponses = {
    "role differences": "Great question! 🎯\n\n**Study Provider (Teacher/Admin):**\n• Create and manage courses\n• Track student progress\n• Upload learning materials\n• Generate analytics and reports\n• Earn revenue from courses\n\n**Study Seeker (Student):**\n• Browse and enroll in courses\n• Track learning progress\n• Access course materials\n• Earn certificates\n• Join study communities\n\nWhich role sounds right for you?",

    "getting started": "I'd love to help you get started! 🚀\n\n**Step 1:** Choose your role above (Provider or Seeker)\n**Step 2:** Create your account with basic information\n**Step 3:** Complete your profile\n**Step 4:** Start exploring!\n\n**For Providers:** You can immediately start creating your first course\n**For Students:** Browse our 1000+ courses and enroll in what interests you\n\nNeed help with any specific step?",

    "available courses": "We have an amazing selection! 📚\n\n**Popular Categories:**\n• Programming (JavaScript, Python, React)\n• Design (UI/UX, Graphic Design)\n• Business (Marketing, Management)\n• Data Science (Analytics, Machine Learning)\n• Languages (English, Spanish, French)\n\n**Course Formats:**\n• Video lectures\n• Interactive exercises\n• Live sessions\n• Downloadable resources\n\nWhat subject interests you most?",

    "pricing": "Our pricing is designed to be accessible! 💰\n\n**For Students:**\n• Free courses available\n• Premium courses: $29-$199\n• Monthly subscription: $39/month (unlimited access)\n• Annual plan: $299/year (save 36%!)\n\n**For Providers:**\n• Free to create and host courses\n• We take 15% commission on sales\n• Premium tools available\n• Marketing support included\n\nWould you like more details about any plan?",

    "support": "We're here to help 24/7! 🤝\n\n**Get Support:**\n• Live chat (that's me!)\n• Email: support@eduplatform.com\n• Help center with tutorials\n• Community forums\n• Video guides\n\n**Response Times:**\n• Chat: Immediate\n• Email: Within 2 hours\n• Complex issues: Within 24 hours\n\nWhat specific help do you need?",

    // Provider-specific responses
    "create course": "Great! Let's get your first course created! 🎯\n\n**Step-by-Step:**\n1. Click 'Create New Course' button\n2. Choose your course category\n3. Add compelling title and description\n4. Upload course thumbnail\n5. Structure your lessons\n6. Add video content and materials\n7. Set pricing and publish!\n\n**Pro Tips:**\n• Start with 5-10 lessons\n• Keep videos under 15 minutes\n• Add quizzes for engagement\n• Use high-quality thumbnails\n\nNeed help with any specific step?",

    "teaching tools": "We have amazing tools for educators! 🛠️\n\n**Content Creation:**\n• Video uploader with auto-transcription\n• Interactive quiz builder\n• Assignment creator\n• Live streaming tools\n\n**Student Management:**\n• Progress tracking dashboard\n• Automated grading system\n• Discussion forums\n• Direct messaging\n\n**Analytics:**\n• Detailed performance metrics\n• Revenue tracking\n• Student engagement data\n• Completion rates\n\nWhich tool interests you most?",

    "earnings": "Let's maximize your teaching income! 💰\n\n**Revenue Model:**\n• You keep 85% of course sales\n• We handle payments and taxes\n• Monthly payouts via PayPal/Bank\n• No upfront costs\n\n**Earning Strategies:**\n• Price competitively ($29-$199)\n• Create course bundles\n• Offer live sessions (premium)\n• Build a student community\n• Regular content updates\n\n**Average Earnings:**\n• New instructors: $200-500/month\n• Established: $1000-5000/month\n• Top instructors: $10,000+/month\n\nWant specific tips for your subject?",

    "engagement": "Boost student engagement with these proven strategies! 🚀\n\n**Content Strategies:**\n• Start each lesson with a hook\n• Use real-world examples\n• Add interactive elements\n• Keep lessons focused (10-15 min)\n\n**Community Building:**\n• Respond to questions quickly\n• Create discussion prompts\n• Host live Q&A sessions\n• Celebrate student achievements\n\n**Gamification:**\n• Add progress milestones\n• Create completion certificates\n• Use quizzes and challenges\n• Offer bonus content\n\n**Results:** Engaged students complete 3x more courses!\n\nWhich strategy would you like to try first?",

    // Student-specific responses
    "course recommendations": "I'd love to help you find perfect courses! 🎯\n\n**Popular Beginner Paths:**\n• **Programming:** Start with HTML/CSS, then JavaScript\n• **Design:** UI/UX Fundamentals → Advanced Design\n• **Business:** Marketing Basics → Digital Strategy\n• **Data:** Excel Mastery → Python for Data\n\n**Based on Trends:**\n• AI & Machine Learning (Hot! 🔥)\n• Digital Marketing\n• Web Development\n• Graphic Design\n\n**Quick Assessment:**\nWhat interests you most?\n1. Creating websites/apps\n2. Designing beautiful things\n3. Analyzing data\n4. Growing businesses\n\nTell me your interest and I'll suggest specific courses!",

    "progress tracking": "Track your learning like a pro! 📊\n\n**Your Dashboard Shows:**\n• Course completion percentages\n• Time spent learning\n• Certificates earned\n• Streak counters\n• Upcoming deadlines\n\n**Pro Tips:**\n• Set daily learning goals (30 min)\n• Use the mobile app for on-the-go\n• Join study groups for motivation\n• Take notes in our built-in tool\n• Review completed lessons\n\n**Motivation Boosters:**\n• Share achievements on social media\n• Set weekly learning targets\n• Reward yourself for milestones\n• Track your skill improvements\n\nWhat's your current learning goal?",

    "certificates": "Earn valuable certificates! 🏆\n\n**How to Get Certificates:**\n1. Complete all course lessons\n2. Pass final assessment (70%+)\n3. Submit any required projects\n4. Certificate auto-generated!\n\n**Certificate Features:**\n• Verified by blockchain\n• Shareable on LinkedIn\n• PDF download available\n• Shows completion date\n• Includes skill verification\n\n**Industry Recognition:**\n• Accepted by 500+ companies\n• Counts toward continuing education\n• Helps with job applications\n• Builds professional credibility\n\n**Pro Tip:** Add certificates to your LinkedIn profile for 40% more profile views!\n\nWorking toward any specific certification?",

    "study tips": "Here are proven study techniques! 📚\n\n**The 25-5 Rule:**\n• Study for 25 minutes\n• Take 5-minute break\n• Repeat 4 times\n• Take longer break (30 min)\n\n**Active Learning:**\n• Take notes while watching\n• Pause and summarize concepts\n• Practice immediately\n• Teach someone else\n\n**Retention Boosters:**\n• Review within 24 hours\n• Use spaced repetition\n• Create mind maps\n• Join discussion forums\n\n**Environment:**\n• Find quiet study space\n• Remove distractions\n• Use good lighting\n• Stay hydrated\n\n**Motivation:**\n• Set small daily goals\n• Track your progress\n• Celebrate small wins\n• Study with friends\n\nWhat's your biggest study challenge?",

    // Signup-specific responses
    "choose expertise": "Great question! Choose based on your strongest skills and passion! 🎯\n\n**Popular & High-Earning Areas:**\n• **Programming** - Always in demand, $50-200/course\n• **Business/Marketing** - Broad appeal, $30-150/course\n• **Design** - Creative field, $40-180/course\n• **Data Science** - Hot topic, $60-250/course\n\n**Tips for Choosing:**\n• Pick something you're genuinely passionate about\n• Consider your professional experience\n• Think about what you enjoy explaining to others\n• Start with one area, expand later\n\n**Pro Tip:** You can always add more expertise areas later! Start with your strongest skill.\n\nWhat field do you have the most experience in?",

    "choose interest": "Excellent! Let me help you pick the perfect learning path! 🌟\n\n**For Career Growth:**\n• **Programming** - High demand, great salaries\n• **Data Science** - Future-proof, analytical\n• **Digital Marketing** - Creative + strategic\n• **Business Skills** - Leadership, management\n\n**For Personal Fulfillment:**\n• **Design** - Express creativity\n• **Languages** - Connect with cultures\n• **Music/Arts** - Develop artistic skills\n• **Health/Fitness** - Improve wellbeing\n\n**Quick Assessment:**\n• Do you like solving problems? → Programming/Data\n• Are you creative? → Design/Arts\n• Do you enjoy helping others? → Business/Health\n• Love learning about cultures? → Languages\n\nWhat sounds most exciting to you?",

    "set goals": "Smart goal setting is key to learning success! 🎯\n\n**SMART Goals Framework:**\n• **Specific** - \"Learn Python for data analysis\"\n• **Measurable** - \"Complete 3 courses in 6 months\"\n• **Achievable** - Start with 30 min/day\n• **Relevant** - Align with career/interests\n• **Time-bound** - Set clear deadlines\n\n**Example Learning Goals:**\n• **Short-term** (1-3 months): Complete beginner course\n• **Medium-term** (3-6 months): Build first project\n• **Long-term** (6-12 months): Get certified, apply skills\n\n**Success Tips:**\n• Start small and build momentum\n• Track your daily progress\n• Celebrate small wins\n• Join study groups for accountability\n\nWhat's your main reason for learning?",

    "next steps": "Here's your roadmap after registration! 🗺️\n\n**Immediate Next Steps:**\n1. **Verify your email** (check inbox + spam)\n2. **Complete your profile** (photo, bio, skills)\n3. **Take our skills assessment** (personalized recommendations)\n4. **Browse course catalog** (start with free courses)\n\n**For Providers:**\n• Set up payment information\n• Create your first course outline\n• Upload a professional photo\n• Write compelling course descriptions\n• Start with 1-2 courses, expand later\n\n**For Students:**\n• Set learning goals and schedule\n• Join relevant study groups\n• Download mobile app for learning on-the-go\n• Start with beginner-friendly courses\n\n**Pro Tip:** Most successful users complete their profile within 24 hours!\n\nNeed help with any specific step?",

    "default": "I understand you're looking for information! 🤔\n\nI can help you with:\n• Role differences and choosing the right path\n• Getting started guide\n• Available courses and subjects\n• Pricing and plans\n• Technical support\n• Platform features\n\nTry asking me something like 'How do I get started?' or use the quick action buttons below!"
};

function initializeChatbot() {
    // Initialize chatbot if it exists on the page
    if (document.getElementById('chatbotContainer')) {
        // Auto-show welcome message after 3 seconds
        setTimeout(() => {
            if (!chatbotOpen) {
                showChatbotNotification();
            }
        }, 3000);
    }
}

function toggleChatbot() {
    const container = document.getElementById('chatbotContainer');
    const toggle = document.getElementById('chatbotToggle');

    if (chatbotOpen) {
        container.classList.remove('active');
        toggle.style.display = 'flex';
        chatbotOpen = false;
    } else {
        container.classList.add('active');
        toggle.style.display = 'none';
        chatbotOpen = true;
        hideChatbotNotification();

        // Focus on input
        setTimeout(() => {
            document.getElementById('chatbotInput').focus();
        }, 300);
    }
}

function showChatbotNotification() {
    const notification = document.querySelector('.chatbot-notification');
    if (notification) {
        notification.style.display = 'block';
    }
}

function hideChatbotNotification() {
    const notification = document.querySelector('.chatbot-notification');
    if (notification) {
        notification.style.display = 'none';
    }
}

function sendMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    input.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Generate bot response after delay
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateBotResponse(message);
        addMessage(response, 'bot');
    }, 1500);
}

function sendQuickMessage(message) {
    // Add user message
    addMessage(message, 'user');

    // Show typing indicator
    showTypingIndicator();

    // Generate bot response after delay
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateBotResponse(message);
        addMessage(response, 'bot');
    }, 1000);
}

function addMessage(content, sender) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';

    // Format message content (handle line breaks and lists)
    const formattedContent = formatMessageContent(content);
    messageContent.innerHTML = formattedContent;

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(messageContent);

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function formatMessageContent(content) {
    // Convert line breaks to <br> and format lists
    return content
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/• (.*?)(<br>|$)/g, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/g, '<ul>$1</ul>')
        .replace(/<\/ul><ul>/g, '');
}

function generateBotResponse(userMessage) {
    const message = userMessage.toLowerCase();

    // Provider-specific responses
    if (message.includes('create') && message.includes('course')) {
        return chatbotResponses["create course"];
    } else if (message.includes('teaching') && message.includes('tool')) {
        return chatbotResponses["teaching tools"];
    } else if (message.includes('earn') || message.includes('money') || message.includes('revenue') || message.includes('income')) {
        return chatbotResponses["earnings"];
    } else if (message.includes('engagement') || message.includes('engage')) {
        return chatbotResponses["engagement"];
    } else if (message.includes('performance') || message.includes('analytics') || message.includes('analyze')) {
        return chatbotResponses["engagement"];

    // Student-specific responses
    } else if (message.includes('recommend') || message.includes('suggestion') || message.includes('what course')) {
        return chatbotResponses["course recommendations"];
    } else if (message.includes('progress') || message.includes('track')) {
        return chatbotResponses["progress tracking"];
    } else if (message.includes('certificate') || message.includes('certification')) {
        return chatbotResponses["certificates"];
    } else if (message.includes('study') && message.includes('tip')) {
        return chatbotResponses["study tips"];
    } else if (message.includes('doing') || message.includes('how am i')) {
        return "You're doing great! 🌟 Based on your dashboard, you have:\n\n• 3 courses in progress\n• 75% average completion rate\n• 48 hours of learning time\n• 5 certificates earned\n\nKeep up the excellent work! What would you like to focus on next?";

    // Signup-specific responses
    } else if (message.includes('expertise') || message.includes('what should i choose')) {
        return chatbotResponses["choose expertise"];
    } else if (message.includes('interest') || message.includes('what should i choose')) {
        return chatbotResponses["choose interest"];
    } else if (message.includes('goal') || message.includes('set') && message.includes('goal')) {
        return chatbotResponses["set goals"];
    } else if (message.includes('next') || message.includes('after') || message.includes('what happens')) {
        return chatbotResponses["next steps"];

    // General responses
    } else if (message.includes('role') || message.includes('difference') || message.includes('provider') || message.includes('student')) {
        return chatbotResponses["role differences"];
    } else if (message.includes('start') || message.includes('begin') || message.includes('how')) {
        return chatbotResponses["getting started"];
    } else if (message.includes('course') || message.includes('subject') || message.includes('learn') || message.includes('available')) {
        return chatbotResponses["available courses"];
    } else if (message.includes('price') || message.includes('cost') || message.includes('pay')) {
        return chatbotResponses["pricing"];
    } else if (message.includes('help') || message.includes('support') || message.includes('contact')) {
        return chatbotResponses["support"];
    } else if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return "Hello! 👋 Welcome to EduPlatform! I'm here to help you navigate our learning platform. What would you like to know?";
    } else if (message.includes('thank') || message.includes('thanks')) {
        return "You're very welcome! 😊 I'm always here to help. Is there anything else you'd like to know about EduPlatform?";
    } else if (message.includes('good') || message.includes('great') || message.includes('awesome')) {
        return "Thank you! 😊 I'm glad I could help! Is there anything else you'd like to know about our platform?";
    } else {
        return chatbotResponses["default"];
    }
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatbotMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.id = 'typingIndicator';

    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="typing-indicator">
            <div class="typing-dots">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;

    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Provider Dashboard Functions
function initializeProviderDashboard() {
    // Initialize provider-specific functionality
    initializeChatbot();

    // Add click handlers for action cards
    const actionCards = document.querySelectorAll('.action-card');
    actionCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = card.querySelector('h3').textContent;
            showNotification(`Opening ${title}...`, 'info');
        });
    });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
`;
document.head.appendChild(style);
