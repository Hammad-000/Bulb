function toggleBulb() {
    const bulb = document.getElementById('bulb');
    const body = document.body;
    const button = document.getElementById('switchBtn');

    bulb.classList.toggle('on');
    body.classList.toggle('light-warmth');

    if (bulb.classList.contains('on')) {
        button.textContent = "Turn OFF";
    } else {
        button.textContent = "Turn ON";
    }
}