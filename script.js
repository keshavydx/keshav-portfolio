// TYPEWRITER EFFECT
// Note: I added a delay so it starts after the page loads smoothly
const bioText = "I craft immersive worlds in Unity, Unreal & VR. A BCA student aiming to build awesome pixelated 2D, 3D, and VR gaming experiences.";
const typeWriterElement = document.getElementById('bio-text');
let index = 0;

function typeWriter() {
    if (index < bioText.length) {
        typeWriterElement.innerHTML += bioText.charAt(index);
        index++;
        setTimeout(typeWriter, 40); // Typing speed
    }
}

// COUNTER ANIMATION (Stats)
const counters = document.querySelectorAll('.counter');
let hasAnimated = false;

function animateCounters() {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 50; // Speed of count
        
        const updateCounter = () => {
            const c = +counter.innerText;
            if(c < target) {
                counter.innerText = Math.ceil(c + increment);
                setTimeout(updateCounter, 30);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
}

window.onload = () => {
    setTimeout(typeWriter, 500); // Start typing after half a second
    setTimeout(animateCounters, 800); // Start numbers shortly after
};
