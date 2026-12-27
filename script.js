// English words and Tamil meanings
const words = [
    { word: "Apple", meaning: "ஆப்பிள்" },
    { word: "Beautiful", meaning: "அழகான" },
    { word: "Friend", meaning: "நண்பர்" },
    { word: "Happy", meaning: "மகிழ்ச்சியான" },
    { word: "Water", meaning: "தண்ணீர்" },
    { word: "Book", meaning: "புத்தகம்" },
    { word: "School", meaning: "பள்ளி" },
    { word: "Love", meaning: "அன்பு" },
    { word: "Family", meaning: "குடும்பம்" },
    { word: "Knowledge", meaning: "அறிவு" },
    { word: "Brave", meaning: "தைரியமான" },
    { word: "Honest", meaning: "நேர்மையான" },
    { word: "Kind", meaning: "இரக்கமுள்ள" },
    { word: "Dream", meaning: "கனவு" },
    { word: "Success", meaning: "வெற்றி" },
    { word: "Morning", meaning: "காலை" },
    { word: "Evening", meaning: "மாலை" },
    { word: "Teacher", meaning: "ஆசிரியர்" },
    { word: "Student", meaning: "மாணவர்" },
    { word: "Computer", meaning: "கணினி" },
    { word: "Nature", meaning: "இயற்கை" },
    { word: "Flower", meaning: "மலர்" },
    { word: "Garden", meaning: "தோட்டம்" },
    { word: "Happy", meaning: "மகிழ்ச்சி" },
    { word: "Courage", meaning: "துணிச்சல்" },
    { word: "Respect", meaning: "மரியாதை" },
    { word: "Peace", meaning: "அமைதி" },
    { word: "Wisdom", meaning: "ஞானம்" },
    { word: "Dreamer", meaning: "கனவு காண்பவர்" },
    { word: "Future", meaning: "எதிர்காலம்" }
];

// Show different sections
function showSection(sectionName) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(sectionName).classList.remove("hidden");
}

// Display vocabulary
// Vocabulary Search Feature
const wordList = document.getElementById("wordList");
const searchWord = document.getElementById("searchWord");

function displayWords(wordArray) {
    wordList.innerHTML = "";

    if (wordArray.length === 0) {
        wordList.innerHTML = "<p>No words found!</p>";
        return;
    }

    wordArray.forEach(item => {
        const div = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = item.word;

        const meaning = document.createElement("p");
        meaning.textContent = item.meaning;

        const button = document.createElement("button");
        button.textContent = "🔊 Listen";
        button.onclick = () => speakWord(item.word);

        div.appendChild(heading);
        div.appendChild(meaning);
        div.appendChild(button);

        wordList.appendChild(div);
    });
}

displayWords(words);

searchWord.addEventListener("input", function () {
    const searchText = searchWord.value.toLowerCase();

    const filteredWords = words.filter(item =>
        item.word.toLowerCase().includes(searchText)
    );

    displayWords(filteredWords);
});

// Flashcardslet currentCard = 0;
let meaningVisible = false;

function revealMeaning() {
    const meaning = document.getElementById("flashMeaning");

    if (!meaningVisible) {
        meaning.textContent = words[currentCard].meaning;
        meaningVisible = true;

        let learned = JSON.parse(
            localStorage.getItem("learnedWords") || "[]"
        );

        if (!learned.includes(words[currentCard].word)) {
            learned.push(words[currentCard].word);
        }

        localStorage.setItem(
            "learnedWords",
            JSON.stringify(learned)
        );

        updateProgress();
    } else {
        meaning.textContent = "Click to see meaning";
        meaningVisible = false;
    }
}
function nextFlashcard() {
    currentCard = (currentCard + 1) % words.length;

    document.getElementById("flashWord").textContent =
        words[currentCard].word;

    document.getElementById("flashMeaning").textContent =
        "Click to see meaning";

    meaningVisible = false;
}

// Quiz questions
const questions = [
    {
        question: "What is the Tamil meaning of Apple?",
        options: ["புத்தகம்", "ஆப்பிள்", "தண்ணீர்"],
        answer: "ஆப்பிள்"
    },
    {
        question: "What is the Tamil meaning of Beautiful?",
        options: ["அழகான", "மகிழ்ச்சி", "நண்பர்"],
        answer: "அழகான"
    },
    {
        question: "What is the Tamil meaning of Water?",
        options: ["அன்பு", "தண்ணீர்", "பள்ளி"],
        answer: "தண்ணீர்"
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("question").textContent = q.question;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    document.getElementById("result").textContent = "";

    q.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;

        button.onclick = () => checkAnswer(option);

        answers.appendChild(button);
    });
}

function checkAnswer(selected) {
    const correct = questions[currentQuestion].answer;
    const result = document.getElementById("result");

    document.querySelectorAll("#answers button").forEach(button => {
        button.disabled = true;
    });

    if (selected === correct) {
        result.textContent = "Correct! சரியான பதில்! 🎉";
        score++;
    } else {
        result.textContent = "Wrong! சரியான பதில்: " + correct;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        const nextButton = document.createElement("button");
        nextButton.textContent = "Next Question";
        nextButton.onclick = loadQuestion;
        document.getElementById("answers").appendChild(nextButton);
    } else {
        const finalButton = document.createElement("button");
        finalButton.textContent = "See Final Score";
        finalButton.onclick = showScore;
        document.getElementById("answers").appendChild(finalButton);
    }
}

function showScore() {
    document.getElementById("question").textContent =
        "Quiz Completed!";

    document.getElementById("answers").innerHTML = "";

    document.getElementById("result").textContent =
        "Your Score: " + score + " / " + questions.length;
}

// Load the first quiz question
loadQuestion();
// English Pronunciation Feature
function speakWord(word) {
    const speech = new SpeechSynthesisUtterance(word);

    speech.lang = "en-US";
    speech.rate = 0.8;
    speech.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}
// Update learning progress
function updateProgress() {
    const learned = JSON.parse(
        localStorage.getItem("learnedWords") || "[]"
    );

    const bestScore = Number(
        localStorage.getItem("bestScore") || 0
    );

    document.getElementById("learnedCount").textContent =
        learned.length;

    document.getElementById("savedScore").textContent =
        bestScore + " / " + questions.length;
}

// Show saved progress when app opens
updateProgress();
// English Sentence Learning
const sentences = [
    {
        english: "Good morning!",
        tamil: "காலை வணக்கம்!",
        category: "Greetings"
    },
    {
        english: "How are you?",
        tamil: "நீங்கள் எப்படி இருக்கிறீர்கள்?",
        category: "Greetings"
    },
    {
        english: "I am a student.",
        tamil: "நான் ஒரு மாணவன் / மாணவி.",
        category: "Education"
    },
    {
        english: "I love my school.",
        tamil: "எனது பள்ளியை நான் நேசிக்கிறேன்.",
        category: "Education"
    },
    {
        english: "I love my family.",
        tamil: "நான் எனது குடும்பத்தை நேசிக்கிறேன்.",
        category: "Family"
    },
    {
        english: "My mother is kind.",
        tamil: "எனது அம்மா அன்பானவர்.",
        category: "Family"
    },
    {
        english: "Where is the railway station?",
        tamil: "ரயில் நிலையம் எங்கே உள்ளது?",
        category: "Travel"
    },
    {
        english: "I want to travel.",
        tamil: "நான் பயணம் செய்ய விரும்புகிறேன்.",
        category: "Travel"
    },
    {
        english: "What are you doing?",
        tamil: "நீங்கள் என்ன செய்கிறீர்கள்?",
        category: "Daily Conversation"
    },
    {
        english: "See you tomorrow.",
        tamil: "நாளை சந்திப்போம்.",
        category: "Daily Conversation"
    }
];

// Display sentences
function displaySentences() {
    const sentenceList =
        document.getElementById("sentenceList");

    const selectedCategory =
        document.getElementById("categoryFilter").value;

    sentenceList.innerHTML = "";

    const filteredSentences = sentences.filter(item =>
        selectedCategory === "All" ||
        item.category === selectedCategory
    );

    filteredSentences.forEach((item, index) => {
        const card = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = item.category;

        const english = document.createElement("h4");
        english.textContent = item.english;

        const tamil = document.createElement("p");
        tamil.textContent = item.tamil;

        const button = document.createElement("button");
        button.textContent = "🔊 Listen";
        button.onclick = () => speakWord(item.english);

        card.appendChild(heading);
        card.appendChild(english);
        card.appendChild(tamil);
        card.appendChild(button);

        sentenceList.appendChild(card);
    });
}

displaySentences();
function recordLearning() {
    const today = new Date().toDateString();

    let lastDate = localStorage.getItem("lastLearningDate");

    let streak = Number(
        localStorage.getItem("learningStreak") || 0
    );

    if (lastDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        if (lastDate === yesterday.toDateString()) {
            streak++;
        } else {
            streak = 1;
        }

        localStorage.setItem("learningStreak", streak);
        localStorage.setItem("lastLearningDate", today);
    }

    document.getElementById("streakCount").textContent = streak;
}

function loadStreak() {
    const streak =
        localStorage.getItem("learningStreak") || 0;

    document.getElementById("streakCount").textContent =
        streak;
}

loadStreak();