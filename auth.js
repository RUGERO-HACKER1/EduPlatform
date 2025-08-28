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
                window.location.href = 'student-dashboard-new.html';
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

    // Validate registered user
    validateRegisteredUser(email, password) {
        try {
            const userData = localStorage.getItem('currentUser');
            if (userData) {
                const user = JSON.parse(userData);
                if (user.email === email && user.password === password) {
                    return user;
                }
            }
        } catch (error) {
            console.error('Error validating user:', error);
        }
        return null;
    }

    // Register new user
    register(userData) {
        try {
            // Add registration timestamp and ID
            userData.id = Date.now().toString();
            userData.registrationDate = new Date().toISOString();
            
            // Store user data
            localStorage.setItem('registeredUser_' + userData.id, JSON.stringify(userData));
            
            // Auto-login after registration
            return this.login(userData);
        } catch (error) {
            console.error('Error registering user:', error);
            return false;
        }
    }

    // Update user profile
    updateProfile(updatedData) {
        if (!this.isLoggedIn) return false;
        
        try {
            // Merge updated data with current user data
            this.currentUser = { ...this.currentUser, ...updatedData };
            
            // Update localStorage
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            
            // Trigger profile update event
            this.triggerAuthEvent('profileUpdate', this.currentUser);
            
            return true;
        } catch (error) {
            console.error('Error updating profile:', error);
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
