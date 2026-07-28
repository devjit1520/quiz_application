QuizMaster — Frontend Quiz Application

QuizMaster is a modern, responsive quiz application built with React and Tailwind CSS. It helps frontend learners practice JavaScript, React, and HTML through timed challenges, XP rewards, streaks, achievements, progress tracking, and detailed performance analytics.

Live Demo

Live Website: Add your Vercel URL here

GitHub Repository: https://github.com/devjit1520/quiz-application

Features

JavaScript, React, and HTML quiz categories

Easy, Medium, Hard, and Mixed difficulty modes

Custom question count and timer

Question and option shuffling

Daily challenges

XP, levels, ranks, and streaks

Achievements and badges

Quiz history with filters and search

Weekly goals and activity tracking

Category analytics

Answer review

Editable player profile

Light and dark mode

Backup, restore, and reset tools

Responsive Terminal Noir interface

LocalStorage persistence

Tech Stack

React

Vite

Tailwind CSS

Framer Motion

React Icons

React Confetti

LocalStorage

Project Structure

src/
├── components/
│   ├── dashboard/
│   ├── home/
│   ├── layout/
│   ├── profile/
│   ├── quiz/
│   └── settings/
├── data/
├── hooks/
├── pages/
├── utils/
├── App.jsx
├── index.css
└── main.jsx

Installation

git clone https://github.com/devjit1520/quiz-application.git
cd quiz-application
npm install
npm run dev

Create a production build:

npm run build
npm run preview


Application Flow

Choose a quiz category.

Configure difficulty, question count, timer, and shuffle options.

Complete the timed quiz.

Review score, XP, streak, and achievements.

Inspect submitted answers.

Track progress through the dashboard, profile, analytics, achievements, and history sections.

Local Data

QuizMaster stores quiz history, player profile, XP, levels, achievements, daily challenge status, weekly goals, theme preference, and best scores in LocalStorage.

The Settings section supports JSON backup export and import.

Deployment

Recommended Vercel settings:

Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install

Future Improvements

Authentication

Cloud synchronization

Leaderboards

Multiplayer quiz battles

AI-generated quizzes

Adaptive difficulty

More programming categories

PWA support

Author

Devjit Mondal

GitHub: https://github.com/devjit1520

LinkedIn: Add your LinkedIn URL here

License

Available for learning, portfolio presentation, and personal development.
