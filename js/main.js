// The welcome message appears on the home page.
// Only index.html connects to this JavaScript file.
window.addEventListener("load", function () {
    alert("Welcome to NOVA STUDIO! Explore the digital art gallery.");
});

// This function gets the mood selected on the home page.
function createMood() {
    var mood = document.getElementById("moodInput").value;
    var result = document.getElementById("moodResult");

    if (mood === "dreamy") {
        result.textContent = "Try soft colours, glowing lights and dreamy backgrounds.";
    } else if (mood === "bold") {
        result.textContent = "Try strong colours, large shapes and high contrast.";
    } else if (mood === "calm") {
        result.textContent = "Try natural colours, simple shapes and open space.";
    } else if (mood === "curious") {
        result.textContent = "Try unusual textures, unexpected patterns and playful details.";
    } else {
        result.textContent = "Choose a mood first to receive your art direction.";
    }
}
