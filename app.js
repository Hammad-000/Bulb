let partyInterval = null;

function setLight(mode) {
    const bulb = document.getElementById('bulb');
    const root = document.documentElement;
    
    // Play synthetic native click sound
    playClickSound();

    // Reset active styling on buttons
    document.querySelectorAll('.btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn-${mode}`).classList.add('active');

    // Update bulb class element
    bulb.className = 'bulb-glass ' + mode;
    clearInterval(partyInterval);

    // Apply lighting glows
    if (mode === 'off') {
        root.style.setProperty('--glow-color', 'rgba(0,0,0,0)');
        root.style.setProperty('--bg-glow', '#121214');
    } else if (mode === 'warm') {
        root.style.setProperty('--glow-color', 'rgba(255, 170, 0, 0.6)');
        root.style.setProperty('--bg-glow', '#1c170d');
    } else if (mode === 'white') {
        root.style.setProperty('--glow-color', 'rgba(255, 255, 255, 0.5)');
        root.style.setProperty('--bg-glow', '#14171c');
    } else if (mode === 'party') {
        root.style.setProperty('--bg-glow', '#0b0914');
        let hue = 0;
        partyInterval = setInterval(() => {
            hue = (hue + 5) % 360;
            root.style.setProperty('--glow-color', `hsla(${hue}, 100%, 50%, 0.6)`);
        }, 50);
    }
}

// UI interface audio clip
function playClickSound() {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const osc = context.createOscillator();
    const gain = context.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(120, context.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, context.currentTime + 0.05);
    
    gain.gain.setValueAtTime(0.15, context.currentTime);
    gain.gain.linearRampToValueAtTime(0, context.currentTime + 0.05);
    
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start();
    osc.stop(context.currentTime + 0.06);
}