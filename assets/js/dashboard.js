document.addEventListener('DOMContentLoaded', () => {
    // Basic navigation for dashboard sections
    const navLinks = document.querySelectorAll('.dashboard-sidebar .nav-link');
    const sections = document.querySelectorAll('.dashboard-section');

    if (navLinks.length > 0 && sections.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    e.preventDefault();
                    
                    // Update active link
                    navLinks.forEach(n => n.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Show target section, hide others
                    sections.forEach(sec => {
                        if ('#' + sec.id === targetId) {
                            sec.style.display = 'block';
                        } else {
                            sec.style.display = 'none';
                        }
                    });
                }
            });
        });

        // Initialize: hide all except the first one or active one
        let activeFound = false;
        sections.forEach(sec => sec.style.display = 'none');
        navLinks.forEach(link => {
            if (link.classList.contains('active')) {
                const targetId = link.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    const targetSec = document.querySelector(targetId);
                    if (targetSec) {
                        targetSec.style.display = 'block';
                        activeFound = true;
                    }
                }
            }
        });
        
        if (!activeFound && sections.length > 0) {
            sections[0].style.display = 'block';
            if (navLinks[0]) navLinks[0].classList.add('active');
        }
    }
});
