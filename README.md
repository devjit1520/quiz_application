<div align="center">

<img src="./docs/quizmaster-cover.svg" width="100%" alt="QuizMaster — Gamified Frontend Quiz Platform" />

<br/>

# QuizMaster

### Gamified Frontend Quiz & Learning Platform

A modern React quiz application that combines configurable quizzes, performance analytics, achievements, XP progression, daily challenges and persistent learning progress.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_QuizMaster-111111?style=for-the-badge&logo=vercel&logoColor=ffffff)](https://quiz-application-lyart-two.vercel.app/)
[![React](https://img.shields.io/badge/React-19-111111?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-111111?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com/)

</div>

---

## Overview

**QuizMaster** is a frontend learning application designed to make technical quiz practice more engaging than a basic question-and-answer interface.

The project combines a reusable React component architecture with a configurable quiz engine, browser-based persistence, gamification and performance tracking. Users can choose quiz settings, complete timed challenges, review results, build streaks, unlock achievements and monitor progress over time.

The application is fully client-side and stores learning progress locally in the browser, making it a practical demonstration of React state management, UI architecture, data transformation and LocalStorage-based persistence.

---

## Live Application

**Production:** https://quiz-application-lyart-two.vercel.app/

> The production build is deployed on Vercel.

---

## Core Features

### Quiz Experience

- Multiple frontend quiz categories
- Easy, Medium, Hard and Mixed difficulty modes
- Configurable question count
- Timed questions
- Question shuffling
- Answer-option shuffling
- Quiz progress tracking
- Result summary after completion
- Detailed answer review

### Daily Challenge

- Dedicated daily challenge mode
- Separate daily-attempt tracking
- Persistent daily challenge progress

### Gamification

- XP-based progression
- Player levels
- Level-up experience
- Achievement system
- Achievement rewards
- Learning streaks
- Progress milestones
- Profile-based learning identity

### Analytics & Progress

- Quiz history
- Score and accuracy tracking
- Category performance
- Weekly activity overview
- Quick statistics
- Quiz-category analytics
- Continue-learning experience
- Weekly learning goals

### User Experience

- Editable learner profile
- Responsive interface
- Dark and light theme support
- Terminal-inspired visual style
- Animated interactions with Framer Motion
- Celebration effects with React Confetti

### Persistence

QuizMaster stores browser-side progress such as:

- Quiz attempts
- Scores and percentages
- Achievements
- Daily challenge state
- User profile
- Weekly goals
- Theme preferences
- Learning progress

using **LocalStorage**.

---

## Quiz Engine

The quiz engine is separated from the UI so quiz configuration and question preparation remain reusable and predictable.

Default configuration includes:

```js
{
  category: "JavaScript",
  difficulty: "Mixed",
  questionCount: 8,
  timer: 25,
  shuffleQuestions: true,
  shuffleOptions: true,
}
```

Supported difficulty values:

```text
Mixed
Easy
Medium
Hard
```

Supported question-count presets:

```text
5
8
10
All
```

This architecture handles filtering, normalization and randomization before the quiz UI renders the final challenge.

---

## Tech Stack

| Area | Technology |
|---|---|
| UI Framework | React 19 |
| Styling | Tailwind CSS 4 |
| Build Tool | Vite 8 |
| Animation | Framer Motion |
| Celebration Effects | React Confetti |
| Icons | React Icons |
| Persistence | LocalStorage / Browser Storage |
| Language | JavaScript ES6+ |
| Deployment | Vercel |

---

## Project Architecture

```text
quiz_application/
├── public/
├── docs/
│   └── quizmaster-cover.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── dashboard/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── profile/
│   │   └── quiz/
│   ├── data/
│   │   └── questions.js
│   ├── hooks/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Quiz.jsx
│   │   └── Quizzes.jsx
│   ├── utils/
│   │   ├── achievementStorage.js
│   │   ├── analyticsUtils.js
│   │   ├── dailyChallengeStorage.js
│   │   ├── profileStorage.js
│   │   ├── questionLearning.js
│   │   ├── quizAnalytics.js
│   │   ├── quizEngine.js
│   │   ├── quizSettings.js
│   │   ├── quizStorage.js
│   │   ├── shuffle.js
│   │   └── weeklyGoalStorage.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

---

## How the Application Works

```text
Home / Learning Dashboard
        ↓
Choose Quiz Category
        ↓
Configure Difficulty, Count & Timer
        ↓
Prepare + Shuffle Questions
        ↓
Complete Timed Quiz
        ↓
Calculate Result & Accuracy
        ↓
Save Quiz Attempt
        ↓
Update XP / Achievements / Progress
        ↓
Review Answers
        ↓
View History & Analytics
```

The top-level application state switches between the learning dashboard and active quiz experience, while dedicated utility modules handle quiz preparation, history, analytics, profile data and achievement progress.

---

## Data & State Design

QuizMaster separates UI components from browser-storage logic.

Examples include:

- `quizEngine.js` — quiz configuration, filtering and shuffling
- `quizStorage.js` — normalized quiz-attempt history
- `achievementStorage.js` — achievement definitions and progress
- `quizAnalytics.js` / `analyticsUtils.js` — performance calculations
- `dailyChallengeStorage.js` — daily challenge persistence
- `weeklyGoalStorage.js` — weekly learning-target persistence
- `profileStorage.js` — learner profile persistence

Quiz history is normalized before being stored and is capped to prevent uncontrolled browser-storage growth.

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/devjit1520/quiz_application.git
```

### 2. Open the project

```bash
cd quiz_application
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start development server

```bash
npm run dev
```

### 5. Create a production build

```bash
npm run build
```

### 6. Preview the production build

```bash
npm run preview
```

No API key or backend configuration is required for the current implementation.

---

## Engineering Highlights

This project demonstrates practical frontend skills including:

- Component-based React architecture
- Complex UI state management
- Reusable quiz configuration logic
- Data normalization before persistence
- LocalStorage architecture
- Derived analytics from historical data
- Gamification logic
- Achievement-progress calculations
- Difficulty filtering and randomized quiz generation
- Responsive UI development
- Theme state management
- Animated interface feedback

---

## What I Learned

Building QuizMaster helped strengthen my understanding of:

- Separating business logic from presentation components
- Designing larger React applications with reusable feature modules
- Maintaining persistent application state without a backend
- Converting quiz history into useful analytics
- Building XP, level and achievement systems
- Handling user progress across multiple independent features
- Managing increasingly complex state while keeping the UI responsive

---

## Future Improvements

Potential next steps include:

- User authentication
- Cloud progress synchronization
- Online leaderboards
- More quiz categories and question banks
- Adaptive difficulty
- Backend-powered question management
- Multiplayer quiz challenges
- AI-assisted question generation
- Progressive Web App support
- Offline-first support

---

## Author

**Devjit Mondal**  
Frontend Developer

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-111111?style=flat-square&logo=vercel&logoColor=ffffff)](https://portfolio-devjit.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-111111?style=flat-square&logo=linkedin&logoColor=0A66C2)](https://www.linkedin.com/in/devjit-mondal-b68947233/)
[![GitHub](https://img.shields.io/badge/GitHub-devjit1520-111111?style=flat-square&logo=github&logoColor=ffffff)](https://github.com/devjit1520)

---

<div align="center">

### `practice → measure → improve → repeat`

Built with React, JavaScript and Tailwind CSS.

</div>
