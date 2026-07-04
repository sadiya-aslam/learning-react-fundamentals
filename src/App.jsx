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

  const [favoriteMovie, setFavoriteMovie] = useState([])

  function deleteMovie(movieId) {

    let deletedMovie = favoriteMovie.filter(movie => {
      return movie.id !== movieId && movie.imdbID !== movieId
    })
    setFavoriteMovie(deletedMovie)
  }


  function addFavorite(favoriteMovieObj) {
    const isAlreadyThere = favoriteMovie.some((movie) => {
      return movie.imdbID === favoriteMovieObj.imdbID

    })
    if (isAlreadyThere) {
      return
    }

    setFavoriteMovie([...favoriteMovie, favoriteMovieObj])

  }





  return (
    <>

      <nav className="navbar">
        <Link to="/">Search Movies</Link>
        <Link to="/favorite" >Favorite Movie❤️</Link>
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
