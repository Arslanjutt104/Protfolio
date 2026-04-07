 var typed = new Typed('.multitext', {
      strings: ['Native IOS Developer ','Hybrid Developer'],
      typeSpeed:100,
      backSpeed:100,
      backDelay:1000,
      loop:true
    });

// Skills Data
const skillsData = {
    ios: {
        title: "Native iOS Developer - Skills",
        skills: [
            "Swift & SwiftUI - Advanced proficiency in modern iOS development",
            "iOS 12-26 - Experience across multiple iOS versions",
            "UIKit & SwiftUI - Building both traditional and modern UIs",
            "Core Data & Realm - Database management and data persistence",
            "RESTful APIs - Integration with backend services",
            "Firebase - Real-time database and authentication",
            "App Store - Publishing and app distribution",
            "MVVM & MVC - Architecture patterns",
            "Git & Version Control - Collaborative development",
            "Unit Testing - XCTest framework",
            "Performance Optimization - Memory management and app performance",
            "Push Notifications - APNs integration"
        ]
    },
    flutter: {
        title: "Flutter Developer - Skills",
        skills: [
            "Dart Programming - Advanced Flutter development",
            "Cross-platform Development - iOS & Android from single codebase",
            "State Management - Provider, Bloc, Riverpod",
            "Material Design & Cupertino - Native look and feel",
            "RESTful APIs - HTTP requests and JSON parsing",
            "Firebase Integration - Authentication, Firestore, Storage",
            "Local Storage - SharedPreferences, SQLite, Hive",
            "Animations - Custom animations and transitions",
            "Widget Development - Custom reusable widgets",
            "Platform Channels - Native code integration",
            "App Publishing - Play Store & App Store deployment",
            "Performance Optimization - App size and speed optimization"
        ]
    }
};

// Modal functionality
const modal = document.getElementById('skillsModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalClose = document.querySelector('.modal-close');
const readMoreButtons = document.querySelectorAll('.read-more-btn');

// Open modal with skills
function openModal(service) {
    const data = skillsData[service];
    if (data) {
        modalTitle.textContent = data.title;
        modalBody.innerHTML = `
            <ul>
                ${data.skills.map(skill => `<li>${skill}</li>`).join('')}
            </ul>
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Event listeners
readMoreButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const service = button.getAttribute('data-service');
        openModal(service);
    });
});

modalClose.addEventListener('click', closeModal);

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Here you would typically send the data to a server
        // For now, we'll just show an alert
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// Portfolio Card Flip Functionality
class PortfolioManager {
    constructor() {
        this.portfolioBoxes = document.querySelectorAll('.portfolio-box');
        this.init();
    }

    init() {
        this.portfolioBoxes.forEach(box => {
            // Get both buttons (front and back)
            const frontBtn = box.querySelector('.portfolio-front .project-btn');
            const backBtn = box.querySelector('.portfolio-back .project-btn');
            
            // Handle click on front button (View Project)
            if (frontBtn) {
                frontBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.flipToBack(box);
                });
            }

            // Handle click on back button (Explore Project)
            if (backBtn) {
                backBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.flipToFront(box);
                });
            }
        });
    }

    flipToBack(box) {
        // Add flipped class to show the back side
        box.classList.add('flipped');
    }

    flipToFront(box) {
        // Remove flipped class to show the front side
        box.classList.remove('flipped');
    }
}

// Initialize Portfolio Manager
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new PortfolioManager();
    });
} else {
    // DOM already loaded
    new PortfolioManager();
}