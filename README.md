# 🎬 EntTime App

The EntTime app fetches data from the OMDB API and renders movies and series in real-time. It provides a seamless browsing experience with modern UI features and local storage integration.

## 🔗 Live Demo
[Click here to view the live application](https://enttime.netlify.app/)

## 🛠️ Tech Stack
* **Frontend:** React.js
* **Routing:** React Router DOM
* **Build Tool:** Vite
* **Notifications:** React-Toastify

## ✨ Key Features
* **Infinite Scrolling:** Automatically loads more movies as the user scrolls down the page.
* **Theme Switcher:** Fully functional Dark and Light mode toggle.
* **Advanced Search & Filters:** Search by title, filter by year, and sort by type (Movie/Series).
* **Persistent Favorites:** Save movies to a favorites list that remains intact even after refreshing the page (using Local Storage).

## 🧠 What I Learned
Building this project was a massive learning experience. The core concepts I mastered include:
* Component state management
* React Hooks basics (`useState`, `useEffect`, `useRef`,`useParams`)
* Creating and implementing Custom Hooks
* Client-side routing with React Router
* Structuring the architecture of a modern frontend application

## 🧗 Challenges Faced
Honestly speaking, everything was a challenge at first! From learning how to write HTML inside JavaScript (JSX) to understanding hooks, as this was my very first time touching React. 

The biggest technical challenge was definitely wrapping my head around how React operates under the hood. Specifically:
* Mastering the `useEffect` hook, understanding the strict rules of the **dependency array**, and learning when to use a **cleanup function** to prevent race conditions and infinite loops.
* Transitioning from a single-file mindset to separating code into clean, modular, and reusable components across different files. 

## 🚀 How to Run Locally

1. Clone the repository to your local machine.
2. Run `npm install` to install all dependencies.
3. Create a `.env` file in the root directory and add your OMDB API key:
   `VITE_OMDB_API_KEY=your_api_key_here`
4. Run `npm run dev` to start the local development server.
