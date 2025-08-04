// Loading Animation
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
  }, 1500);
});

// Tab Switching
const tabs = document.querySelectorAll(".tab");
const sections = {
  quiz: document.getElementById("quiz-tab"),
  joke: document.getElementById("joke-tab"),
  weather: document.getElementById("weather-tab"),
};

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const selected = tab.dataset.tab;
    Object.keys(sections).forEach(key => {
      sections[key].classList.add("hidden");
    });
    sections[selected].classList.remove("hidden");
  });
});

// Quiz Logic
const quizQuestions = [
  {
    question: "What language runs in a web browser?",
    options: ["Java", "C++", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HotMail", "How To Make Landingpage"],
    answer: "HyperText Markup Language",
  }
];

let quizIndex = 0;
const quizBox = document.getElementById("quiz-container");
const nextButton = document.getElementById("next-btn");

function displayQuestion() {
  const q = quizQuestions[quizIndex];
  quizBox.innerHTML = `
    <h3>${q.question}</h3>
    <div class="options">
      ${q.options.map(opt => `
        <label>
          <input type="radio" name="option" value="${opt}" />
          ${opt}
        </label><br>`).join("")}
    </div>
  `;
}

nextButton.addEventListener("click", () => {
  const chosen = document.querySelector('input[name="option"]:checked');
  if (!chosen) return alert("Please select an answer.");

  const correct = chosen.value === quizQuestions[quizIndex].answer;
  alert(correct ? "✅ Correct!" : "❌ Incorrect!");

  quizIndex++;
  if (quizIndex < quizQuestions.length) {
    displayQuestion();
  } else {
    quizBox.innerHTML = "<h3>🎉 Quiz Complete!</h3>";
    nextButton.style.display = "none";
  }
});

displayQuestion();

// Joke Fetch
document.getElementById("joke-btn").addEventListener("click", async () => {
  const jokeOutput = document.getElementById("joke");
  jokeOutput.textContent = "Loading joke...";
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    const joke = await res.json();
    jokeOutput.innerHTML = `${joke.setup} <br><strong>${joke.punchline}</strong>`;
  } catch {
    jokeOutput.textContent = "Failed to load joke!";
  }
});

// Weather Fetch
document.getElementById("getWeather").addEventListener("click", async () => {
  const city = document.getElementById("cityInput").value.trim();
  const output = document.getElementById("weatherResult");

  if (!city) return output.innerText = "Please enter a city name!";

  const apiKey = "578ef4078e904abea5c155110252507"; // Replace if needed
  output.textContent = "Fetching weather...";

  try {
    const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=578ef4078e904abea5c155110252507&q=${city}`);
    const data = await res.json();

    if (data.error) {
      output.innerText = `❌ ${data.error.message}`;
    } else {
      const { temp_c, condition, humidity, wind_kph } = data.current;
      output.innerHTML = `
        📍 ${data.location.name}, ${data.location.country}<br>
        🌡️ Temp: ${temp_c}°C<br>
        ☁️ ${condition.text}<br>
        💧 Humidity: ${humidity}%<br>
        🌬️ Wind: ${wind_kph} km/h
      `;
    }
  } catch {
    output.innerText = "❌ Failed to fetch weather!";
  }
});
