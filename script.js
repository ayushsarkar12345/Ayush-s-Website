// --- Typewriter Effect ---
const typingText = document.getElementById('typing-text');
const phrase = "MERN Stack Dev | Computer Vision Enthusiast";
let i = 0;

function typeWriter() {
    if (i < phrase.length) {
        typingText.innerHTML += phrase.charAt(i);
        i++;
        setTimeout(typeWriter, 50); // Adjust typing speed here
    } else {
        // Add blinking cursor at the end
        setInterval(() => {
            if (typingText.innerHTML.endsWith('_')) {
                typingText.innerHTML = typingText.innerHTML.slice(0, -1);
            } else {
                typingText.innerHTML += '_';
            }
        }, 500);
    }
}

// Start typing effect slightly after load
setTimeout(typeWriter, 800);


// --- Matrix Digital Rain Background ---
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Binary and hex characters
const characters = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$*';
const charsArray = characters.split('');

const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = [];

// Initialize drops
for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    // Translucent black to create fading trail effect
    ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00f3ff'; // Neon Cyan text
    ctx.font = fontSize + 'px "Share Tech Mono"';

    for (let i = 0; i < drops.length; i++) {
        const text = charsArray[Math.floor(Math.random() * charsArray.length)];
        
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop to top randomly to create staggered rain
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

// Run animation
setInterval(drawMatrix, 33);

// Handle window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});