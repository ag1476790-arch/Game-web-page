🎮 Game Web Page — Rock Paper Scissors
📖 Overview

This is a simple interactive Rock Paper Scissors game built using HTML, CSS, and JavaScript.
It allows you to play against the computer, keeps score, and displays results dynamically.

🧩 Features

🪨 Choose Rock, 📄 Paper, or ✂️ Scissors to play.

💻 The computer randomly selects its choice.

🧮 Real-time scoring system for both player and computer.

🔁 “Reset” button to start a new game session.

🎨 Stylish design with hover effects and color-coded results.

🗂️ Project Structure
game-web-page/
│
├── js1.html     # Main HTML structure
├── js1.css      # Styling for layout and game visuals
└── Js1.js       # Game logic and interactivity

🚀 How to Run

Download or clone this repository.

Make sure the following files are in the same directory:

js1.html

js1.css

Js1.js

An images/ folder containing:

rock.png

paper.png

scissors.png

Open js1.html in your browser.

Play the game by clicking on Rock, Paper, or Scissors!

🧠 Game Logic

The player’s choice is captured when clicking one of the icons.

The computer’s choice is randomly selected using:

const opt = ["rock", "paper", "scissors"];
const compChoice = opt[Math.floor(Math.random() * 3)];


The winner is determined by standard Rock–Paper–Scissors rules.

Scores and messages update dynamically in the browser.

🧹 Reset Feature

Click the Reset button to:

Set both scores to 0

Reset the message to “Let’s Play”

Reset the round counter

💡 Future Enhancements

Add sound effects for wins and losses.

Display computer’s chosen image.

Include animations for moves.

Add leaderboard or session history.

👨‍💻 Author

Created by [Ankit Ghosh] — a simple yet fun front-end JavaScript project.
