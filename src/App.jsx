import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import MovieDetails from './MovieDetails.jsx'
import Home from './Home.jsx'
import { Link, Route, Routes } from 'react-router-dom'
import Favorites from './Favorites.jsx'



function App() {
const [isDark,setIsDark]=useState(false);
  const [favoriteMovie, setFavoriteMovie] = useState(() => { return JSON.parse(localStorage.getItem('favMovieArr'))||[]})

  function deleteMovie(movieId) {

    let remainingMovie = favoriteMovie.filter(movie => {
      return movie.id !== movieId && movie.imdbID !== movieId
    })
    localStorage.setItem('favMovieArr',JSON.stringify(remainingMovie))
    setFavoriteMovie(remainingMovie)
  }


  function addFavorite(favoriteMovieObj) {
    const isAlreadyThere = favoriteMovie.some((movie) => {
      return movie.imdbID === favoriteMovieObj.imdbID

    })
    if (isAlreadyThere) {
      return
    }
    const updateFavorites=[...favoriteMovie,favoriteMovieObj]
    localStorage.setItem('favMovieArr',JSON.stringify(updateFavorites))

    setFavoriteMovie(updateFavorites)

  }


  
 useEffect(() => {
    if (isDark) {
      document.body.className = "dark-theme";
    } else {
      document.body.className = "light-theme";
    }
  }, [isDark])




  return (
    <>

      <nav className="navbar">
        <Link to="/">Search Movies</Link>
        <Link to="/favorite" >Favorite Movie❤️</Link>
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
