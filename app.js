let state = 0;

function toggleBulb() {
    const bulb = document.getElementById('bulb');
    const button = document.getElementById('switchBtn');

    // Cycle through states: 0 -> 1 -> 2 -> 0
    state = (state + 1) % 3;

    if (state === 0) {
        // OFF State
        bulb.className = 'bulb-glass'; // Removes all light classes
        button.textContent = "Turn ON (Yellow)";
    } else if (state === 1) {
        // FIRST CLICK: Yellow State
        bulb.className = 'bulb-glass on-yellow';
        button.textContent = "Switch to White";
    } else if (state === 2) {
        // SECOND CLICK: White State
        bulb.className = 'bulb-glass on-white';
        button.textContent = "Turn OFF";
    }
}