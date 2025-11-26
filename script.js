// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Handle recommendation form submission
    const recommendationForm = document.getElementById('recommendationForm');
    const recommendationsList = document.getElementById('recommendationsList');
    const popup = document.getElementById('popup');
    
    recommendationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('recName').value;
        const title = document.getElementById('recTitle').value;
        const message = document.getElementById('recMessage').value;
        
        // Create new recommendation card
        const newRecommendation = document.createElement('div');
        newRecommendation.className = 'recommendation-card';
        newRecommendation.innerHTML = `
            <div class="recommendation-header">
                <img src="https://picsum.photos/seed/${Date.now()}/50/50.jpg" alt="${name}">
                <div class="recommendation-info">
                    <h4>${name}</h4>
                    <p>${title}</p>
                </div>
            </div>
            <p>"${message}"</p>
        `;
        
        // Add to recommendations list
        recommendationsList.appendChild(newRecommendation);
        
        // Show popup
        showPopup();
        
        // Reset form
        recommendationForm.reset();
        
        // Scroll to the new recommendation
        setTimeout(() => {
            newRecommendation.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 100);
    });
    
    // Close popup function
    window.closePopup = function() {
        popup.style.display = 'none';
    };
    
    // Show popup function
    function showPopup() {
        popup.style.display = 'flex';
        
        // Auto close after 3 seconds
        setTimeout(() => {
            popup.style.display = 'none';
        }, 3000);
    }
    
    // Close popup when clicking outside
    popup.addEventListener('click', function(e) {
        if (e.target === popup) {
            closePopup();
        }
    });
    
    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'linear-gradient(135deg, #5568d3 0%, #6b3a8a 100%)';
        } else {
            header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
    });
    
    // Add animation to skill items on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(item);
    });
    
    // Observe all project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Observe all recommendation cards
    const recommendationCards = document.querySelectorAll('.recommendation-card');
    recommendationCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});
