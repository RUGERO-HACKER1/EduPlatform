// Demo Setup Script for EduPlatform
// This script sets up sample data for demonstration purposes

function setupDemoData() {
    console.log('Setting up demo data...');
    
    // Clear existing data
    localStorage.clear();
    
    // Set up demo users
    const demoTeacher = {
        id: 'demo_teacher_1',
        firstName: 'John',
        lastName: 'Teacher',
        email: 'teacher@demo.com',
        password: 'teacher123',
        role: 'provider',
        phone: '+1-555-0123',
        organization: 'Tech University',
        position: 'Senior Instructor',
        experience: '6-10',
        expertise: 'JavaScript, Web Development, Programming',
        bio: 'Experienced web developer and educator with over 8 years of teaching experience.',
        registrationDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    };
    
    const demoStudent = {
        id: 'demo_student_1',
        firstName: 'Jane',
        lastName: 'Student',
        email: 'student@demo.com',
        password: 'student123',
        role: 'student',
        interests: ['Programming', 'Web Development'],
        level: 'some-knowledge',
        goal: 'career-change',
        enrolledCourses: ['course_1', 'course_2'],
        completedCourses: [],
        progress: {
            'course_1': { completed: 2, total: 4, percentage: 50 },
            'course_2': { completed: 1, total: 3, percentage: 33 }
        },
        certificates: [],
        joinDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
        lastActive: new Date().toISOString()
    };
    
    // Set up demo courses
    const demoCourses = [
        {
            id: 'course_1',
            title: 'JavaScript Fundamentals',
            description: 'Learn the basics of JavaScript programming from variables to functions and beyond.',
            instructor: 'John Teacher',
            instructorId: 'demo_teacher_1',
            price: 99,
            duration: '8 weeks',
            level: 'Beginner',
            category: 'Programming',
            thumbnail: '💻',
            lessons: [
                { id: 'lesson_1', title: 'Introduction to JavaScript', duration: '30 min', completed: true },
                { id: 'lesson_2', title: 'Variables and Data Types', duration: '45 min', completed: true },
                { id: 'lesson_3', title: 'Functions and Scope', duration: '60 min', completed: false },
                { id: 'lesson_4', title: 'DOM Manipulation', duration: '90 min', completed: false }
            ],
            enrolledStudents: ['demo_student_1'],
            rating: 4.8,
            reviews: 45,
            createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'active'
        },
        {
            id: 'course_2',
            title: 'Web Design Mastery',
            description: 'Master modern web design principles and create stunning user interfaces.',
            instructor: 'John Teacher',
            instructorId: 'demo_teacher_1',
            price: 129,
            duration: '10 weeks',
            level: 'Intermediate',
            category: 'Design',
            thumbnail: '🎨',
            lessons: [
                { id: 'lesson_1', title: 'Design Principles', duration: '45 min', completed: true },
                { id: 'lesson_2', title: 'Color Theory', duration: '60 min', completed: false },
                { id: 'lesson_3', title: 'Typography', duration: '50 min', completed: false }
            ],
            enrolledStudents: ['demo_student_1'],
            rating: 4.6,
            reviews: 32,
            createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'active'
        },
        {
            id: 'course_3',
            title: 'Python for Data Science',
            description: 'Learn Python programming for data analysis and machine learning applications.',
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
            createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'active'
        }
    ];
    
    // Set up demo messages
    const demoMessages = [
        {
            id: 'msg_1',
            senderId: 'demo_teacher_1',
            receiverId: 'demo_student_1',
            senderName: 'John Teacher',
            content: 'Welcome to the JavaScript Fundamentals course! I\'m excited to have you as a student. Feel free to reach out if you have any questions.',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            read: true
        },
        {
            id: 'msg_2',
            senderId: 'demo_student_1',
            receiverId: 'demo_teacher_1',
            senderName: 'Jane Student',
            content: 'Thank you! I\'m really looking forward to learning JavaScript. I have some experience with HTML and CSS, but JavaScript is new to me.',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
            read: true
        },
        {
            id: 'msg_3',
            senderId: 'demo_teacher_1',
            receiverId: 'demo_student_1',
            senderName: 'John Teacher',
            content: 'That\'s perfect! Having HTML and CSS knowledge will definitely help. Make sure to practice the exercises in each lesson. How are you finding the first few lessons?',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            read: true
        },
        {
            id: 'msg_4',
            senderId: 'demo_student_1',
            receiverId: 'demo_teacher_1',
            senderName: 'Jane Student',
            content: 'The lessons are great! I just completed the Variables and Data Types lesson. I have a question about the difference between let and const - when should I use each one?',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            read: false
        }
    ];
    
    // Store all demo data
    localStorage.setItem('courses', JSON.stringify(demoCourses));
    localStorage.setItem('students', JSON.stringify([demoStudent]));
    localStorage.setItem('messages', JSON.stringify(demoMessages));
    localStorage.setItem('notifications', JSON.stringify([]));
    
    console.log('Demo data setup complete!');
    console.log('Demo accounts:');
    console.log('Teacher: teacher@demo.com / teacher123');
    console.log('Student: student@demo.com / student123');
    
    return {
        teacher: demoTeacher,
        student: demoStudent,
        courses: demoCourses,
        messages: demoMessages
    };
}

// Auto-setup demo data if no data exists
if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        // Check if demo data already exists
        const existingCourses = localStorage.getItem('courses');
        const existingStudents = localStorage.getItem('students');
        
        if (!existingCourses || !existingStudents) {
            console.log('No existing data found. Setting up demo data...');
            setupDemoData();
        } else {
            console.log('Demo data already exists.');
        }
    });
}

// Export for manual setup
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { setupDemoData };
}
