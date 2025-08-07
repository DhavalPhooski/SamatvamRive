let riveInstance;
let numberInput;

// Initialize Rive
const r = new rive.Rive({
    src: "Samatvam.riv",
    canvas: document.getElementById("canvas"),
    autoplay: true,
    stateMachines: "State Machine 1",
    onLoad: () => {
        r.resizeDrawingSurfaceToCanvas();

        // Get the Rive state machine input once Rive is loaded
        const inputs = r.stateMachineInputs("State Machine 1");
        numberInput = inputs.find(input => input.name === "Number 1");

        // Store instance if needed globally
        riveInstance = r;
    },
});

// Scroll event listener
window.addEventListener("scroll", () => {
    if (!numberInput) return;

    // Get scroll percentage (0 to 1)
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.min(scrollTop / docHeight, 1); // Clamp to 1

    // Map to 0–100
    const newValue = scrollPercent * 100;

    // Update Rive input
    numberInput.value = newValue;
});
