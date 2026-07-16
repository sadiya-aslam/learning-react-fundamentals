import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import MovieDetails from './MovieDetails.jsx'
import Home from './Home.jsx'
import { Link, Route, Routes } from 'react-router-dom'
import Favorites from './Favorites.jsx'
import useLocalStorage from './useLocalStorage.js'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { toast } from 'react-toastify'

function App() {
const [isDark,setIsDark]=useLocalStorage('theme',false)

const [favoriteMovie, setFavoriteMovie] =useLocalStorage('favMovieArr',[])
  function deleteMovie(movieId,removeObj) {

    let remainingMovie = favoriteMovie.filter(movie => {
      return movie.id !== movieId && movie.imdbID !== movieId
    })
    setFavoriteMovie(remainingMovie)
    toast.success(`${removeObj.Title} is removed from favorites`);
  }


  function addFavorite(favoriteMovieObj) {
    const isAlreadyThere = favoriteMovie.some((movie) => {
      return movie.imdbID === favoriteMovieObj.imdbID

    })
    if (isAlreadyThere) {
      toast.error(`${favoriteMovieObj.Title} is already added to favorites`);
      return
    }
    const updateFavorites=[...favoriteMovie,favoriteMovieObj]
   setFavoriteMovie(updateFavorites)
   toast.success(`${favoriteMovieObj.Title} is added to favorites`);
  }

useEffect(() => {
    if (isDark) {
      document.body.className = "dark-theme";
    } else {
      document.body.className = "light-theme";
    }
  }, [isDark]);


  


  return (
    <>
<ToastContainer 
        position="bottom-right" 
        autoClose={3000} 
        theme="dark" 
      />
      <nav className="navbar">
        <Link to="/" className='nav-link' >Search Movies</Link>
        <Link to="/favorite"  className='nav-link'>Favorite Movie❤️</Link>
        <button onClick={()=>{setIsDark(isDark=>!isDark)}} className='theme-toggle-btn'>{isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}</button>
      </nav>
      <Routes>
        <Route path="/"
         element={<Home addFavorite={addFavorite}/>}
        ></Route>
        <Route path="/favorite" 
        element={<Favorites favoriteMovie={favoriteMovie} deleteMovie={deleteMovie}/>} ></Route>
        <Route path='/movie/:id' 
        element={<MovieDetails/>}></Route>
      </Routes>
    </>
  )
}
export default App
