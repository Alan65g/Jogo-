// Eye tracking animation
document.addEventListener('mousemove', (e) => {
    const eyes = document.querySelectorAll('.iris');
    const rect = document.querySelector('.anime-girl').getBoundingClientRect();
    
    eyes.forEach(eye => {
        const eyeRect = eye.getBoundingClientRect();
        const eyeCenterX = eyeRect.left + eyeRect.width / 2;
        const eyeCenterY = eyeRect.top + eyeRect.height / 2;
        
        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
        const distance = Math.min(5, Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) / 50);
        
        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;
        
        eye.style.transform = `translate(calc(-50% + ${moveX}px), ${moveY}px)`;
    });
});

// Add interactive hover effect
const animeGirl = document.querySelector('.anime-girl');
animeGirl.addEventListener('mouseenter', () => {
    animeGirl.style.transform = 'scale(1.05)';
    animeGirl.style.transition = 'transform 0.3s ease';
});

animeGirl.addEventListener('mouseleave', () => {
    animeGirl.style.transform = 'scale(1)';
});

// Random sparkle generation
function createRandomSparkle() {
    const container = document.querySelector('.container');
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    sparkle.style.position = 'absolute';
    sparkle.style.fontSize = Math.random() * 20 + 15 + 'px';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.opacity = '0';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.animation = 'sparkle 2s ease-in-out';
    
    container.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 2000);
}

// Generate sparkles periodically
setInterval(createRandomSparkle, 1500);

// Add click interaction
animeGirl.addEventListener('click', () => {
    const mouth = document.querySelector('.smile');
    mouth.style.transform = 'scaleX(1.2)';
    mouth.style.transition = 'transform 0.2s ease';
    
    setTimeout(() => {
        mouth.style.transform = 'scaleX(1)';
    }, 200);
    
    // Create burst of sparkles
    for (let i = 0; i < 5; i++) {
        setTimeout(createRandomSparkle, i * 100);
    }
});
