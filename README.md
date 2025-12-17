Client-Side Web Development Project (Nuxt 3)

📌 Project Overview

This project is a client-side single-page application (SPA) built with Nuxt.js 3 and Vue.js 3, based on a provided minigame template.
The goal was to analyze the original template and enhance it using modern frontend development practices, UI components, state management, and internationalization.

The application includes:

a simple minigame

mock authentication

protected pages

API testing views

multilingual interface (English & Lithuanian)

The backend logic is mocked using Nuxt server routes, as the focus of the assignment is frontend development, not backend persistence.

🛠️ Technologies Used

Vue.js 3 (Composition API)

Nuxt.js 3

Pinia – state management

Nuxt UI – UI components

Nuxt i18n – internationalization

TypeScript

HTML5 / CSS3

LocalStorage (game state persistence)

📁 Project Structure (Key Parts)
app/
├─ pages/                # File-based routing
│  ├─ index.vue
│  ├─ login.vue
│  ├─ register.vue
│  ├─ dashboard.vue
│  ├─ diablo3.vue
│  └─ game.vue
│
├─ components/           # Reusable UI components
├─ layouts/              # Default layout with navigation
├─ stores/               # Pinia stores (auth, game)
├─ composables/          # API composables
├─ server/
│  └─ api/v1/            # Mock server routes
│
├─ i18n/                 # Translation files (en, lt)
└─ assets/css/           # Global styles

🔐 Authentication (Mocked)

Authentication is cookie-based and simulated for learning purposes.

Login and registration set an auth cookie

Protected routes use Nuxt middleware

No real database or password storage is used

This approach allows:

route protection

session simulation

realistic frontend behavior

🎮 Minigame Features

Click-based scoring game

Multiple difficulty levels

Countdown timer

Game state handled with Pinia

High score stored in LocalStorage

Game statistics:

games played

average score

recent scores

🌍 Internationalization (i18n)

Two languages supported:

English (en)

Lithuanian (lt)

Language switcher in the navigation bar

All UI text translated

No URL prefix strategy (clean URLs)

🔌 API Testing Pages

The application includes pages to test mock API endpoints:

Dashboard

Test Hello API

Test Profile API

Displays JSON-formatted responses

Diablo III API Tester

Test access token

Get profile

Get acts

Get specific act by ID

Get item by slug

All endpoints are implemented as Nuxt server routes and return mock data.

🚀 Running the Project Locally
Requirements

Node.js 18 or 20 LTS

npm

Setup
npm install

Run
npm run dev


Open in browser:

http://localhost:3000


(port may vary if 3000 is in use)

🧪 Testing Checklist

Registration and login work correctly

Protected pages redirect when unauthenticated

Logout clears session and redirects to login

API buttons return JSON responses

Language switch updates UI text

Minigame works correctly on all difficulties

No blank screens or crashes during navigation

⚠️ Notes

Backend logic is mocked intentionally

No real Diablo III API calls are made

No user data is persisted after app restart

This is expected and acceptable for the assignment scope

📖 Learning Outcomes

Through this project, the following skills were practiced:

Vue 3 Composition API

Nuxt 3 file-based routing

State management with Pinia

UI libraries integration

Internationalization

Middleware and route protection

Client-side architecture and structure

📄 Author

Student: Giorgi Tabatadze
Course: Client-Side Web Development
Institution: Vilniaus Kolegija (VIKO)
Year: 2025–2026