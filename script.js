
let jokes = [
    "Why did the banana go to the doctor? Because it wasn't peeling well!",
    "Why was the math book sad? Because it had too many problems!",
    "What do you call a sleeping dinosaur? A dino-snore!",
    "Why did the computer go to the doctor? It had a virus!",
    "What do you call cheese that isn't yours? Nacho cheese!",
    "Why did the bicycle fall over? Because it was two-tired!",
    "What do clouds wear? Thunderwear!"
];

function generateJoke() {
    let random = Math.floor(Math.random() * jokes.length);

    document.getElementById("joke").innerHTML =
        jokes[random];
}
