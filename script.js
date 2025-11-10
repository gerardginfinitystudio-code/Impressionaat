// Initialize Vanta.js background
if (typeof VANTA !== 'undefined') {
    VANTA.BIRDS({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        backgroundColor: 0x667eea,
        color1: 0x764ba2,
        color2: 0x667eea,
        birdSize: 1.20,
        wingSpan: 25.00,
        speedLimit: 3.00,
        separation: 20.00,
        alignment: 20.00,
        cohesion: 20.00,
        quantity: 3.00
    });
}

// ... (TOT el codi que hi ha dins de <script> fins al final)