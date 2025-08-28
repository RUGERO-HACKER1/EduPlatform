// Authentication utility functions for EduPlatform

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.isLoggedIn = false;
        this.init();
    }

    init() {
        // Check if user is logged in on page load
        this.checkAuthStatus();
        
        // Set up session timeout (30 minutes)
        this.setupSessionTimeout();
    }

    checkAuthStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const userData = localStorage.getItem('currentUser');
        const loginTime = localStorage.getItem('loginTime');
        
        if (isLoggedIn === 'true' && userData && loginTime) {
            // Check if session is still valid (30 minutes)
            const sessionDuration = Date.now() - parseInt(loginTime);
            const maxSessionTime = 30 * 60 * 1000; // 30 minutes
            
            if (sessionDuration < maxSessionTime) {
                this.currentUser = JSON.parse(userData);
                this.isLoggedIn = true;
                this.updateLoginTime(); // Extend session
            } else {
                this.logout(); // Session expired
            }
        }
    }

    login(userData) {
        this.currentUser = userData;
        this.isLoggedIn = true;
        
        // Store in localStorage
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('userRole', userData.role);
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('loginTime', Date.now().toString());
        
        // Trigger login event
        this.triggerAuthEvent('login', userData);
        
        return true;
    }

    logout() {
        this.currentUser = null;
        this.isLoggedIn = false;
        
        // Clear localStorage
        localStorage.removeItem('currentUser');
        localStorage.removeItem('userRole');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('loginTime');
        
        // Trigger logout event
        this.triggerAuthEvent('logout');
        
        // Redirect to login page
        window.location.href = 'login.html';
    }

    updateLoginTime() {
        localStorage.setItem('loginTime', Date.now().toString());
    }

    setupSessionTimeout() {
        // Check session every 5 minutes
        setInterval(() => {
            if (this.isLoggedIn) {
                const loginTime = localStorage.getItem('loginTime');
                if (loginTime) {
                    const sessionDuration = Date.now() - parseInt(loginTime);
                    const maxSessionTime = 30 * 60 * 1000; // 30 minutes
                    
                    if (sessionDuration >= maxSessionTime) {
                        alert('Your session has expired. Please log in again.');
                        this.logout();
                    }
                }
            }
        }, 5 * 60 * 1000); // Check every 5 minutes
    }

    requireAuth(allowedRoles = []) {
        if (!this.isLoggedIn) {
            window.location.href = 'login.html';
            return false;
        }
        
        if (allowedRoles.length > 0 && !allowedRoles.includes(this.currentUser.role)) {
            alert('You do not have permission to access this page.');
            this.redirectToDashboard();
            return false;
        }
        
        return true;
    }

    redirectToDashboard() {
        if (this.currentUser) {
            if (this.currentUser.role === 'provider') {
                window.location.href = 'provider-dashboard.html';
            } else {
                window.location.href = 'student-dashboard.html';
            }
        } else {
            window.location.href = 'login.html';
        }
    }

    getCurrentUser() {
        return this.currentUser;
    }

    getUserRole() {
        return this.currentUser ? this.currentUser.role : null;
    }

    isProvider() {
        return this.currentUser && this.currentUser.role === 'provider';
    }

    isStudent() {
        return this.currentUser && this.currentUser.role === 'student';
    }

    triggerAuthEvent(eventType, data = null) {
        const event = new CustomEvent(`auth:${eventType}`, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    // Demo user validation
    validateDemoUser(email, password) {
        const demoUsers = [
            {
                email: 'teacher@demo.com',
                password: 'teacher123',
                role: 'provider',
                firstName: 'John',
                lastName: 'Teacher',
                id: 'demo_teacher_1'
            },
            {
                email: 'student@demo.com',
                password: 'student123',
                role: 'student',
                firstName: 'Jane',
                lastName: 'Student',
                id: 'demo_student_1'
            }
        ];
        
        return demoUsers.find(user => user.email === email && user.password === password);
    }

    // Enhanced user validation
    validateRegisteredUser(email, password) {
        try {
            // Check students
            const students = JSON.parse(localStorage.getItem('students') || '[]');
            const student = students.find(s => s.email === email && s.password === password && s.isActive);
            if (student) {
                return student;
            }

            // Check providers
            const providers = JSON.parse(localStorage.getItem('providers') || '[]');
            const provider = providers.find(p => p.email === email && p.password === password && p.isActive);
            if (provider) {
                return provider;
            }
        } catch (error) {
            console.error('Error validating user:', error);
        }
        return null;
    }

    // Enhanced login with better validation
    validateUser(email, password) {
        // First try demo users
        const demoUser = this.validateDemoUser(email, password);
        if (demoUser) {
            return demoUser;
        }

        // Then try registered users
        const registeredUser = this.validateRegisteredUser(email, password);
        if (registeredUser) {
            // Update last login date
            this.updateLastLoginDate(registeredUser.id);
            return registeredUser;
        }

        return null;
    }

    // Update last login date
    updateLastLoginDate(userId) {
        try {
            const user = this.getUserById(userId);
            if (user) {
                user.lastLoginDate = new Date().toISOString();
                this.updateUserInStorage(user);
            }
        } catch (error) {
            console.error('Error updating last login date:', error);
        }
    }

    // Get user by ID
    getUserById(userId) {
        try {
            // Try individual user record first
            const userData = localStorage.getItem('user_' + userId);
            if (userData) {
                return JSON.parse(userData);
            }

            // Fallback to collections
            const students = JSON.parse(localStorage.getItem('students') || '[]');
            const student = students.find(s => s.id === userId);
            if (student) return student;

            const providers = JSON.parse(localStorage.getItem('providers') || '[]');
            const provider = providers.find(p => p.id === userId);
            if (provider) return provider;

        } catch (error) {
            console.error('Error getting user by ID:', error);
        }
        return null;
    }

    // Update user in storage
    updateUserInStorage(userData) {
        try {
            // Update individual user record
            localStorage.setItem('user_' + userData.id, JSON.stringify(userData));

            // Update in appropriate collection
            if (userData.role === 'student') {
                const students = JSON.parse(localStorage.getItem('students') || '[]');
                const index = students.findIndex(s => s.id === userData.id);
                if (index !== -1) {
                    students[index] = userData;
                    localStorage.setItem('students', JSON.stringify(students));
                }
            } else if (userData.role === 'provider') {
                const providers = JSON.parse(localStorage.getItem('providers') || '[]');
                const index = providers.findIndex(p => p.id === userData.id);
                if (index !== -1) {
                    providers[index] = userData;
                    localStorage.setItem('providers', JSON.stringify(providers));
                }
            }

            // Update current user if it's the same user
            if (this.currentUser && this.currentUser.id === userData.id) {
                this.currentUser = userData;
                localStorage.setItem('currentUser', JSON.stringify(userData));
            }

            return true;
        } catch (error) {
            console.error('Error updating user in storage:', error);
            return false;
        }
    }

    // Register new user
    register(userData) {
        try {
            // Check if email already exists
            if (this.isEmailRegistered(userData.email)) {
                console.error('Email already registered');
                return false;
            }

            // Generate unique ID
            userData.id = userData.role + '_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            userData.registrationDate = new Date().toISOString();
            userData.lastLoginDate = null;
            userData.isActive = true;

            // Enhanced user data structure
            if (userData.role === 'student') {
                userData.enrolledCourses = userData.enrolledCourses || [];
                userData.completedCourses = userData.completedCourses || [];
                userData.progress = userData.progress || {};
                userData.certificates = userData.certificates || [];
                userData.achievements = userData.achievements || [];
                userData.studyStreak = 0;
                userData.totalStudyHours = 0;
                userData.preferences = userData.preferences || {
                    notifications: true,
                    theme: 'light',
                    language: 'en'
                };
            } else if (userData.role === 'provider') {
                userData.createdCourses = userData.createdCourses || [];
                userData.totalStudents = 0;
                userData.rating = 0;
                userData.totalEarnings = 0;
                userData.preferences = userData.preferences || {
                    notifications: true,
                    theme: 'light',
                    language: 'en'
                };
            }

            // Store user data in appropriate collection
            this.saveUserToStorage(userData);

            // Auto-login after registration
            return this.login(userData);
        } catch (error) {
            console.error('Error registering user:', error);
            return false;
        }
    }

    // Check if email is already registered
    isEmailRegistered(email) {
        // Check in students
        const students = JSON.parse(localStorage.getItem('students') || '[]');
        if (students.some(student => student.email === email)) {
            return true;
        }

        // Check in providers
        const providers = JSON.parse(localStorage.getItem('providers') || '[]');
        if (providers.some(provider => provider.email === email)) {
            return true;
        }

        return false;
    }

    // Save user to appropriate storage collection
    saveUserToStorage(userData) {
        if (userData.role === 'student') {
            const students = JSON.parse(localStorage.getItem('students') || '[]');
            students.push(userData);
            localStorage.setItem('students', JSON.stringify(students));
        } else if (userData.role === 'provider') {
            const providers = JSON.parse(localStorage.getItem('providers') || '[]');
            providers.push(userData);
            localStorage.setItem('providers', JSON.stringify(providers));
        }

        // Also store individual user record for quick access
        localStorage.setItem('user_' + userData.id, JSON.stringify(userData));
    }

    // Enhanced profile update
    updateProfile(updatedData) {
        if (!this.isLoggedIn) return false;

        try {
            // Merge updated data with current user data
            this.currentUser = { ...this.currentUser, ...updatedData };

            // Update in storage
            const success = this.updateUserInStorage(this.currentUser);

            if (success) {
                // Trigger profile update event
                this.triggerAuthEvent('profileUpdate', this.currentUser);
                return true;
            }

            return false;
        } catch (error) {
            console.error('Error updating profile:', error);
            return false;
        }
    }

    // Enhanced user activity tracking
    trackUserActivity(activityType, data = {}) {
        if (!this.isLoggedIn) return false;

        try {
            const activity = {
                id: 'activity_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                userId: this.currentUser.id,
                type: activityType,
                data: data,
                timestamp: new Date().toISOString()
            };

            // Store activity
            const activities = JSON.parse(localStorage.getItem('userActivities') || '[]');
            activities.push(activity);

            // Keep only last 1000 activities to prevent storage bloat
            if (activities.length > 1000) {
                activities.splice(0, activities.length - 1000);
            }

            localStorage.setItem('userActivities', JSON.stringify(activities));

            return true;
        } catch (error) {
            console.error('Error tracking user activity:', error);
            return false;
        }
    }

    // Get user activities
    getUserActivities(userId = null, limit = 50) {
        try {
            const targetUserId = userId || (this.currentUser ? this.currentUser.id : null);
            if (!targetUserId) return [];

            const activities = JSON.parse(localStorage.getItem('userActivities') || '[]');
            return activities
                .filter(activity => activity.userId === targetUserId)
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                .slice(0, limit);
        } catch (error) {
            console.error('Error getting user activities:', error);
            return [];
        }
    }

    // Deactivate user account
    deactivateAccount(userId = null) {
        try {
            const targetUserId = userId || (this.currentUser ? this.currentUser.id : null);
            if (!targetUserId) return false;

            const user = this.getUserById(targetUserId);
            if (user) {
                user.isActive = false;
                user.deactivatedDate = new Date().toISOString();

                const success = this.updateUserInStorage(user);

                // If deactivating current user, logout
                if (targetUserId === this.currentUser?.id) {
                    this.logout();
                }

                return success;
            }

            return false;
        } catch (error) {
            console.error('Error deactivating account:', error);
            return false;
        }
    }

    // Change password
    changePassword(currentPassword, newPassword) {
        if (!this.isLoggedIn) return false;
        
        if (this.currentUser.password !== currentPassword) {
            return { success: false, message: 'Current password is incorrect' };
        }
        
        try {
            this.currentUser.password = newPassword;
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            
            return { success: true, message: 'Password changed successfully' };
        } catch (error) {
            console.error('Error changing password:', error);
            return { success: false, message: 'Error changing password' };
        }
    }

    // Get user preferences
    getPreferences() {
        if (!this.isLoggedIn) return {};
        
        const preferences = localStorage.getItem(`preferences_${this.currentUser.id}`);
        return preferences ? JSON.parse(preferences) : {};
    }

    // Save user preferences
    savePreferences(preferences) {
        if (!this.isLoggedIn) return false;
        
        try {
            localStorage.setItem(`preferences_${this.currentUser.id}`, JSON.stringify(preferences));
            return true;
        } catch (error) {
            console.error('Error saving preferences:', error);
            return false;
        }
    }
}

// Create global auth manager instance
const auth = new AuthManager();

// Utility functions for easy access
function requireAuth(allowedRoles = []) {
    return auth.requireAuth(allowedRoles);
}

function getCurrentUser() {
    return auth.getCurrentUser();
}

function logout() {
    auth.logout();
}

function isLoggedIn() {
    return auth.isLoggedIn;
}

function getUserRole() {
    return auth.getUserRole();
}

// Auto-redirect based on authentication status
function autoRedirect() {
    const currentPage = window.location.pathname.split('/').pop();
    const publicPages = ['index.html', 'index-new.html', 'login.html', 'provider-signup.html', 'student-signup.html'];
    
    if (!publicPages.includes(currentPage) && !auth.isLoggedIn) {
        window.location.href = 'login.html';
    }
}

// Initialize auto-redirect on page load
document.addEventListener('DOMContentLoaded', function() {
    // Don't auto-redirect on signup/login pages
    const currentPage = window.location.pathname.split('/').pop();
    const authPages = ['login.html', 'provider-signup.html', 'student-signup.html'];
    
    if (!authPages.includes(currentPage)) {
        autoRedirect();
    }
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AuthManager, auth };
}
