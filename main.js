// Simple click interaction for skills
document.querySelectorAll('.skill-tag').forEach(skill => {
    skill.addEventListener('click', function() {
        this.style.transform = 'scale(1.05)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});