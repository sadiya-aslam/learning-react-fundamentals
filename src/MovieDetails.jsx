import { useParams } from "react-router-dom"
import { useEffect,useState } from "react"
import './App.css'

export default function MovieDetails(){
    const[movieDetails,setmovieDetails]=useState(null)
    const {id}=useParams()
    useEffect(()=>{

        async function fetchMovieDetails(){
        try{    
         let response=await fetch(`https://www.omdbapi.com/?i=${id}&apikey=c3b4c3ea`);
        let rawData=await response.json()
        console.log(rawData)
        setmovieDetails(rawData)
        }
         catch(e){
          console.log(e.message)
        }
    }
       
        fetchMovieDetails()
    },[id])
    
if(!movieDetails){
    return <h2 className="loading-text">Loading Movie Details....🍿</h2>
}

return (
    <div className="movie-details-container">
      
      
      <div className="movie-poster-section">
        <img src={movieDetails.Poster} alt="movie-poster" className="detail-poster" />
      </div>

      
      <div className="movie-info-section">
        <h2>{movieDetails.Title}</h2>
        
        
        <div className="movie-badges">
          <span className="badge">⭐ {movieDetails.imdbRating}</span>
          <span className="badge">🎭 {movieDetails.Genre}</span>
          <span className="badge">📅 {movieDetails.Released}</span>
          
          
          {movieDetails.totalSeasons && (
            <span className="badge">📺 {movieDetails.totalSeasons} Seasons</span>
          )}
        </div>

        <div className="movie-text">
          <h3>Plot</h3>
          <p>{movieDetails.Plot}</p>
          
          <h3>Cast</h3>
          <p>{movieDetails.Actors}</p>
        </div>
      </div>

    </div>
  )
}
