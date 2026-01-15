const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

const messages = [
    "Are you sure?",
    "Really sure??",
    "Think again...",
    "Last chance!",
    "Surely not?",
    "You're breaking my heart ;("
];

let messageIndex = 0;

noBtn.addEventListener('click', () => {
    // Change No button text
    noBtn.innerText = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    
    // Make Yes button bigger
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize * 1.5) + 'px';
    yesBtn.style.padding = (currentSize * 1.2) + 'px ' + (currentSize * 2.4) + 'px';
});

yesBtn.addEventListener('click', () => {
    document.querySelector('.container').innerHTML = `
        <video autoplay loop muted playsinline class="valentine-video">
            <source src="video.mp4" type="video/mp4">
        </video>
        <h1>Yay! See you on the 14th! ❤️</h1>
    `;
});

