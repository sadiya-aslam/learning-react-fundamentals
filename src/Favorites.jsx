
import MovieCard from "./MovieCard.jsx"
import { useState,useEffect } from 'react'
import './App.css'
export default function Favorites({favoriteMovie,deleteMovie}){

return(<>
<h2>My Favorite Movies</h2>
 <div className="movie-grid">
          {favoriteMovie.map((m) => {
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
        </div>
        </>
)
}