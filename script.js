
const jokes = [

    "Why don't skeletons fight each other? They don't have the guts!",

    "Why did the scarecrow win an award? Because he was outstanding in his field!",

    "What do you call a fake noodle? An impasta!",

    "Why did the bicycle fall over? It was two-tired!",

    "What do you call cheese that isn't yours? Nacho cheese!",

    "Why don't eggs tell jokes? They might crack up!",

    "What do you call a sleeping dinosaur? A dino-snore!",

    "Why did the computer go to the doctor? It had a virus!",

    "What did one wall say to the other? I'll meet you at the corner!",

    "Why was the math book sad? Because it had too many problems!",

    "What do you call a bear with no teeth? A gummy bear!",

    "Why did the tomato blush? Because it saw the salad dressing!",

    "What kind of music do mummies listen to? Wrap music!",

    "Why can't your nose be 12 inches long? Because then it would be a foot!",

    "What do you call a fish wearing a bowtie? Sofishticated!",

    "Why did the cookie visit the doctor? It was feeling crummy!",

    "What do you call a magic dog? A Labracadabrador!",

    "Why are frogs so happy? They eat whatever bugs them!",

    "What did the ocean say to the beach? Nothing, it just waved!",

    "Why was the broom late? It swept in!",

    "What do you call an alligator in a vest? An investigator!",

    "Why did the banana go to the doctor? It wasn't peeling well!",

    "What is a ghost's favourite dessert? I-Scream!",

    "Why did the student eat his homework? Because the teacher said it was a piece of cake!",

    "What do you call a dinosaur with an extensive vocabulary? A thesaurus!",

    "Why did the phone wear glasses? It lost its contacts!",

    "What did the zero say to the eight? Nice belt!",

    "Why did the golfer bring two pairs of pants? In case he got a hole in one!",

    "What do you call a cow with no legs? Ground beef!",

    "Why are elevator jokes so good? They work on many levels!",

    "What do you call a factory that makes okay products? A satisfactory!",

    "Why did the music teacher need a ladder? To reach the high notes!",

    "What do you call a pig that knows karate? A pork chop!",

    "Why did the teddy bear say no to dessert? Because it was stuffed!",

    "What did the left eye say to the right eye? Between us, something smells!",

    "Why don't scientists trust atoms? Because they make up everything!",

    "What do you call a belt made of watches? A waist of time!",

    "Why did the orange stop rolling? It ran out of juice!",

    "What do you call a pile of cats? A meowtain!",

    "Why did the stadium get hot after the game? All the fans left!",

    "What did the janitor say when he jumped out of the closet? Supplies!",

    "Why did the coffee file a police report? It got mugged!",

    "What do you call a dinosaur that crashes his car? Tyrannosaurus wrecks!",

    "Why was the calendar nervous? Its days were numbered!",

    "What did the grape say when it got stepped on? Nothing, it just let out a little wine!",

    "Why are ghosts bad liars? You can see right through them!",

    "What do you call a can opener that doesn't work? A can't opener!",

    "Why did the chicken join a band? Because it had drumsticks!",

    "What do you call a snowman with a six-pack? An abdominal snowman!",

    "Why did the picture go to jail? Because it was framed!",

    "What do you call a dog magician? A Labracadabrador!",

    "Why did the computer get cold? It left its Windows open!",

    "What do you call a lazy kangaroo? A pouch potato!",

    "Why did the barber win the race? He knew a shortcut!",

    "What do you call a nervous javelin thrower? Shakespeare!",

    "Why was the stadium so cool? It was full of fans!"

];

let laughCount = 0;
let voiceEnabled = true;
let previousJoke = -1;

const speech = document.getElementById("speech");
const laughCounter = document.getElementById("laughCount");
const grimmy = document.getElementById("grimmy");
const voiceButton = document.getElementById("voiceButton");

// Tell a random dad joke
function tellJoke() {

    let jokeIndex;

    // Avoid repeating the previous joke
    do {
        jokeIndex = Math.floor(Math.random() * jokes.length);
    } while (jokes.length > 1 && jokeIndex === previousJoke);

    previousJoke = jokeIndex;

    const joke = jokes[jokeIndex];

    speech.innerText = joke;

    laughCount++;
    laughCounter.innerText = laughCount;

    // Make Grimmy laugh
    grimmy.classList.remove("laugh");

    void grimmy.offsetWidth;

    grimmy.classList.add("laugh");

    // Read the joke aloud
    if (voiceEnabled && "speechSynthesis" in window) {

        speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(joke);

        utterance.rate = 0.9;
        utterance.pitch = 1.4;

        speechSynthesis.speak(utterance);
    }
}

// Turn voice ON or OFF
function toggleVoice() {

    if (!("speechSynthesis" in window)) {
        speech.innerText = "Sorry! Your browser does not support voice.";
        return;
    }

    voiceEnabled = !voiceEnabled;

    if (voiceEnabled) {
        voiceButton.innerText = "🔊 Voice ON";
    } else {
        speechSynthesis.cancel();
        voiceButton.innerText = "🔇 Voice OFF";
    }
}

// Stop the current voice
function stopVoice() {

    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
    }
}
