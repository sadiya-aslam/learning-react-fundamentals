
import MovieCard from "./MovieCard.jsx"
import { useState, useEffect } from 'react'
import './App.css'
export default function Favorites({ favoriteMovie, deleteMovie }) {

  const [sortType, setSortType] = useState("")

    
    let sortedMovie = [...favoriteMovie]
    if (sortType === "year") {
      sortedMovie = sortedMovie.sort((a, b) => {
        let yearA = parseInt(a.Year)
        let yearB = parseInt(b.Year)
        return yearB - yearA
      })
    }
    else if (sortType === "title") {
      sortedMovie = sortedMovie.sort((a, b) => {
        let titleA = a.Title
        let titleB = b.Title
        return titleA.localeCompare(titleB)
      })
    }
  
  



  return (<>
  <div className="flex-col-center">
    <h2 className="fav-heading">My Favorite Movies</h2>
    <select name="sorting-type" id="sort-select" value={sortType} onChange={()=>{
       setSortType(event.target.value)
    }}>
      <option value="">Recently Added</option>
      <option value="year">By Year</option>
      <option value="title">By Title</option>

    </select>
    </div>

    {sortedMovie.length>0?
    <div className="movie-grid">

      {sortedMovie.map((m) => {
        return (
          <MovieCard
            key={m.imdbID}
            id={m.imdbID}
            title={m.Title}
            genre={m.Type}
            rating="8.9"
            Img={m.Poster}
            deleteMovie={deleteMovie}
            showSaveBtn={true}
          />
        )
      })}
    </div>:<h2 className="fav-heading">No Favorite Movie Added</h2>}
  </>
  )
}