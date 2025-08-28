// Comprehensive Data Management System for EduPlatform

class DataManager {
    constructor() {
        this.init();
    }

    init() {
        // Initialize sample data if not exists
        this.initializeSampleData();
    }

    // Initialize sample data for demonstration
    initializeSampleData() {
        if (!localStorage.getItem('courses')) {
            const sampleCourses = [
                {
                    id: 'course_1',
                    title: 'JavaScript Fundamentals',
                    description: 'Learn the basics of JavaScript programming',
                    instructor: 'John Teacher',
                    instructorId: 'demo_teacher_1',
                    price: 99,
                    duration: '8 weeks',
                    level: 'Beginner',
                    category: 'Programming',
                    thumbnail: '💻',
                    lessons: [
                        { id: 'lesson_1', title: 'Introduction to JavaScript', duration: '30 min', completed: false },
                        { id: 'lesson_2', title: 'Variables and Data Types', duration: '45 min', completed: false },
                        { id: 'lesson_3', title: 'Functions and Scope', duration: '60 min', completed: false },
                        { id: 'lesson_4', title: 'DOM Manipulation', duration: '90 min', completed: false }
                    ],
                    enrolledStudents: ['demo_student_1'],
                    rating: 4.8,
                    reviews: 45,
                    createdAt: '2024-01-15',
                    status: 'active'
                },
                {
                    id: 'course_2',
                    title: 'Web Design Mastery',
                    description: 'Master modern web design principles and techniques',
                    instructor: 'John Teacher',
                    instructorId: 'demo_teacher_1',
                    price: 129,
                    duration: '10 weeks',
                    level: 'Intermediate',
                    category: 'Design',
                    thumbnail: '🎨',
                    lessons: [
                        { id: 'lesson_1', title: 'Design Principles', duration: '45 min', completed: false },
                        { id: 'lesson_2', title: 'Color Theory', duration: '60 min', completed: false },
                        { id: 'lesson_3', title: 'Typography', duration: '50 min', completed: false }
                    ],
                    enrolledStudents: ['demo_student_1'],
                    rating: 4.6,
                    reviews: 32,
                    createdAt: '2024-02-01',
                    status: 'active'
                },
                {
                    id: 'course_3',
                    title: 'Python for Data Science',
                    description: 'Learn Python programming for data analysis and machine learning',
                    instructor: 'John Teacher',
                    instructorId: 'demo_teacher_1',
                    price: 149,
                    duration: '12 weeks',
                    level: 'Advanced',
                    category: 'Data Science',
                    thumbnail: '🐍',
                    lessons: [
                        { id: 'lesson_1', title: 'Python Basics', duration: '60 min', completed: false },
                        { id: 'lesson_2', title: 'NumPy and Pandas', duration: '90 min', completed: false },
                        { id: 'lesson_3', title: 'Data Visualization', duration: '75 min', completed: false }
                    ],
                    enrolledStudents: [],
                    rating: 4.9,
                    reviews: 28,
                    createdAt: '2024-02-20',
                    status: 'draft'
                }
            ];
            localStorage.setItem('courses', JSON.stringify(sampleCourses));
        }

        if (!localStorage.getItem('students')) {
            const sampleStudents = [
                {
                    id: 'demo_student_1',
                    firstName: 'Jane',
                    lastName: 'Student',
                    email: 'student@demo.com',
                    enrolledCourses: ['course_1', 'course_2'],
                    completedCourses: [],
                    progress: {
                        'course_1': { completed: 2, total: 4, percentage: 50 },
                        'course_2': { completed: 1, total: 3, percentage: 33 }
                    },
                    certificates: [],
                    joinDate: '2024-01-20',
                    lastActive: new Date().toISOString()
                }
            ];
            localStorage.setItem('students', JSON.stringify(sampleStudents));
        }

        if (!localStorage.getItem('messages')) {
            const sampleMessages = [
                {
                    id: 'msg_1',
                    senderId: 'demo_teacher_1',
                    receiverId: 'demo_student_1',
                    senderName: 'John Teacher',
                    content: 'Welcome to the JavaScript Fundamentals course! I\'m excited to have you as a student. Feel free to reach out if you have any questions.',
                    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
                    read: true
                },
                {
                    id: 'msg_2',
                    senderId: 'demo_student_1',
                    receiverId: 'demo_teacher_1',
                    senderName: 'Jane Student',
                    content: 'Thank you! I\'m really looking forward to learning JavaScript. I have some experience with HTML and CSS, but JavaScript is new to me.',
                    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(), // 2 days ago + 30 min
                    read: true
                },
                {
                    id: 'msg_3',
                    senderId: 'demo_teacher_1',
                    receiverId: 'demo_student_1',
                    senderName: 'John Teacher',
                    content: 'That\'s perfect! Having HTML and CSS knowledge will definitely help. Make sure to practice the exercises in each lesson. How are you finding the first few lessons?',
                    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
                    read: true
                },
                {
                    id: 'msg_4',
                    senderId: 'demo_student_1',
                    receiverId: 'demo_teacher_1',
                    senderName: 'Jane Student',
                    content: 'The lessons are great! I just completed the Variables and Data Types lesson. I have a question about the difference between let and const - when should I use each one?',
                    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
                    read: false
                }
            ];
            localStorage.setItem('messages', JSON.stringify(sampleMessages));
        }

        if (!localStorage.getItem('notifications')) {
            localStorage.setItem('notifications', JSON.stringify([]));
        }
    }

    // Course Management
    getCourses() {
        return JSON.parse(localStorage.getItem('courses') || '[]');
    }

    getCourse(courseId) {
        const courses = this.getCourses();
        return courses.find(course => course.id === courseId);
    }

    saveCourse(courseData) {
        const courses = this.getCourses();
        const existingIndex = courses.findIndex(course => course.id === courseData.id);
        
        if (existingIndex !== -1) {
            courses[existingIndex] = { ...courses[existingIndex], ...courseData };
        } else {
            courseData.id = 'course_' + Date.now();
            courseData.createdAt = new Date().toISOString();
            courses.push(courseData);
        }
        
        localStorage.setItem('courses', JSON.stringify(courses));
        return courseData;
    }

    deleteCourse(courseId) {
        const courses = this.getCourses();
        const filteredCourses = courses.filter(course => course.id !== courseId);
        localStorage.setItem('courses', JSON.stringify(filteredCourses));
        return true;
    }

    // Student Management
    getStudents() {
        return JSON.parse(localStorage.getItem('students') || '[]');
    }

    getStudent(studentId) {
        const students = this.getStudents();
        return students.find(student => student.id === studentId);
    }

    saveStudent(studentData) {
        const students = this.getStudents();
        const existingIndex = students.findIndex(student => student.id === studentData.id);
        
        if (existingIndex !== -1) {
            students[existingIndex] = { ...students[existingIndex], ...studentData };
        } else {
            studentData.id = 'student_' + Date.now();
            studentData.joinDate = new Date().toISOString();
            students.push(studentData);
        }
        
        localStorage.setItem('students', JSON.stringify(students));
        return studentData;
    }

    // Enrollment Management
    enrollStudent(studentId, courseId) {
        const students = this.getStudents();
        const courses = this.getCourses();
        
        const student = students.find(s => s.id === studentId);
        const course = courses.find(c => c.id === courseId);
        
        if (student && course) {
            if (!student.enrolledCourses.includes(courseId)) {
                student.enrolledCourses.push(courseId);
                student.progress[courseId] = { completed: 0, total: course.lessons.length, percentage: 0 };
            }
            
            if (!course.enrolledStudents.includes(studentId)) {
                course.enrolledStudents.push(studentId);
            }
            
            localStorage.setItem('students', JSON.stringify(students));
            localStorage.setItem('courses', JSON.stringify(courses));
            return true;
        }
        return false;
    }

    // Progress Management
    updateProgress(studentId, courseId, lessonId) {
        const students = this.getStudents();
        const student = students.find(s => s.id === studentId);
        
        if (student && student.progress[courseId]) {
            const course = this.getCourse(courseId);
            if (course) {
                const lesson = course.lessons.find(l => l.id === lessonId);
                if (lesson && !lesson.completed) {
                    lesson.completed = true;
                    student.progress[courseId].completed++;
                    student.progress[courseId].percentage = 
                        Math.round((student.progress[courseId].completed / student.progress[courseId].total) * 100);
                    
                    // Update course data
                    this.saveCourse(course);
                    localStorage.setItem('students', JSON.stringify(students));
                    
                    // Check if course is completed
                    if (student.progress[courseId].percentage === 100) {
                        this.completeCourse(studentId, courseId);
                    }
                    
                    return true;
                }
            }
        }
        return false;
    }

    completeCourse(studentId, courseId) {
        const students = this.getStudents();
        const student = students.find(s => s.id === studentId);
        
        if (student && !student.completedCourses.includes(courseId)) {
            student.completedCourses.push(courseId);
            
            // Generate certificate
            const certificate = {
                id: 'cert_' + Date.now(),
                courseId: courseId,
                studentId: studentId,
                issuedDate: new Date().toISOString(),
                certificateNumber: 'EDU-' + Date.now()
            };
            
            student.certificates.push(certificate);
            localStorage.setItem('students', JSON.stringify(students));
            
            // Send notification
            this.sendNotification(studentId, 'Congratulations! You have completed the course and earned a certificate!');
            
            return certificate;
        }
        return null;
    }

    // Message Management
    getMessages(userId) {
        const messages = JSON.parse(localStorage.getItem('messages') || '[]');
        return messages.filter(msg => msg.senderId === userId || msg.receiverId === userId);
    }

    getConversation(user1Id, user2Id) {
        const messages = JSON.parse(localStorage.getItem('messages') || '[]');
        return messages.filter(msg => 
            (msg.senderId === user1Id && msg.receiverId === user2Id) ||
            (msg.senderId === user2Id && msg.receiverId === user1Id)
        ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    }

    sendMessage(senderId, receiverId, content, senderName = 'User') {
        const messages = JSON.parse(localStorage.getItem('messages') || '[]');
        const message = {
            id: 'msg_' + Date.now(),
            senderId: senderId,
            receiverId: receiverId,
            senderName: senderName,
            content: content,
            timestamp: new Date().toISOString(),
            read: false
        };
        
        messages.push(message);
        localStorage.setItem('messages', JSON.stringify(messages));
        
        // Send notification to receiver
        this.sendNotification(receiverId, `New message from ${senderName}`);
        
        return message;
    }

    markMessageAsRead(messageId) {
        const messages = JSON.parse(localStorage.getItem('messages') || '[]');
        const message = messages.find(msg => msg.id === messageId);
        if (message) {
            message.read = true;
            localStorage.setItem('messages', JSON.stringify(messages));
        }
    }

    // Notification Management
    getNotifications(userId) {
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        return notifications.filter(notif => notif.userId === userId);
    }

    sendNotification(userId, message, type = 'info') {
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        const notification = {
            id: 'notif_' + Date.now(),
            userId: userId,
            message: message,
            type: type,
            timestamp: new Date().toISOString(),
            read: false
        };
        
        notifications.push(notification);
        localStorage.setItem('notifications', JSON.stringify(notifications));
        return notification;
    }

    markNotificationAsRead(notificationId) {
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        const notification = notifications.find(notif => notif.id === notificationId);
        if (notification) {
            notification.read = true;
            localStorage.setItem('notifications', JSON.stringify(notifications));
        }
    }

    // Enhanced messaging functions
    markConversationAsRead(userId, otherUserId) {
        const messages = JSON.parse(localStorage.getItem('messages') || '[]');
        let updated = false;

        messages.forEach(msg => {
            if (msg.senderId === otherUserId && msg.receiverId === userId && !msg.read) {
                msg.read = true;
                updated = true;
            }
        });

        if (updated) {
            localStorage.setItem('messages', JSON.stringify(messages));
        }
        return updated;
    }

    getConversations(userId) {
        const messages = this.getMessages(userId);
        const conversations = new Map();

        messages.forEach(msg => {
            const otherUserId = msg.senderId === userId ? msg.receiverId : msg.senderId;
            const otherUserName = msg.senderId === userId ? 'Unknown' : msg.senderName;

            if (!conversations.has(otherUserId) ||
                new Date(msg.timestamp) > new Date(conversations.get(otherUserId).lastMessage.timestamp)) {

                const unreadCount = messages.filter(m =>
                    m.senderId === otherUserId &&
                    m.receiverId === userId &&
                    !m.read
                ).length;

                conversations.set(otherUserId, {
                    userId: otherUserId,
                    userName: otherUserName,
                    lastMessage: msg,
                    unreadCount: unreadCount
                });
            }
        });

        return Array.from(conversations.values())
                   .sort((a, b) => new Date(b.lastMessage.timestamp) - new Date(a.lastMessage.timestamp));
    }

    // Enhanced user management for messaging
    getAllUsers() {
        const students = this.getStudents();
        const providers = this.getProviders();

        return [
            ...students.map(s => ({...s, role: 'student'})),
            ...providers.map(p => ({...p, role: 'provider'}))
        ];
    }

    getUserById(userId) {
        const allUsers = this.getAllUsers();
        return allUsers.find(user => user.id === userId);
    }

    getUnreadNotificationCount(userId) {
        const notifications = this.getNotifications(userId);
        return notifications.filter(notif => !notif.read).length;
    }

    getUnreadMessageCount(userId) {
        const messages = this.getMessages(userId);
        return messages.filter(msg => msg.receiverId === userId && !msg.read).length;
    }

    markAllNotificationsAsRead(userId) {
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        let updated = false;

        notifications.forEach(notif => {
            if (notif.userId === userId && !notif.read) {
                notif.read = true;
                updated = true;
            }
        });

        if (updated) {
            localStorage.setItem('notifications', JSON.stringify(notifications));
        }
        return updated;
    }

    // Analytics
    getTeacherAnalytics(teacherId) {
        const courses = this.getCourses().filter(course => course.instructorId === teacherId);
        const students = this.getStudents();
        
        let totalStudents = 0;
        let totalRevenue = 0;
        let totalRating = 0;
        let totalReviews = 0;
        
        courses.forEach(course => {
            totalStudents += course.enrolledStudents.length;
            totalRevenue += course.price * course.enrolledStudents.length;
            totalRating += course.rating * course.reviews;
            totalReviews += course.reviews;
        });
        
        return {
            totalCourses: courses.length,
            totalStudents: totalStudents,
            totalRevenue: totalRevenue,
            averageRating: totalReviews > 0 ? (totalRating / totalReviews).toFixed(1) : 0,
            activeCourses: courses.filter(c => c.status === 'active').length,
            draftCourses: courses.filter(c => c.status === 'draft').length
        };
    }

    getStudentAnalytics(studentId) {
        const student = this.getStudent(studentId);
        if (!student) return null;
        
        const enrolledCourses = student.enrolledCourses.length;
        const completedCourses = student.completedCourses.length;
        const certificates = student.certificates.length;
        
        let totalProgress = 0;
        Object.values(student.progress).forEach(progress => {
            totalProgress += progress.percentage;
        });
        
        const averageProgress = enrolledCourses > 0 ? Math.round(totalProgress / enrolledCourses) : 0;
        
        return {
            enrolledCourses: enrolledCourses,
            completedCourses: completedCourses,
            certificates: certificates,
            averageProgress: averageProgress,
            studyStreak: 7, // Mock data
            totalStudyHours: Math.round(enrolledCourses * 15) // Mock calculation
        };
    }
}

// Create global data manager instance
const dataManager = new DataManager();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DataManager, dataManager };
}
