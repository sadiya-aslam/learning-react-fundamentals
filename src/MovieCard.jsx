import { useState } from "react"
import { useNavigate } from "react-router-dom";

import { Link } from "react-router-dom"
export default function MovieCard({ id, title, genre, Img, deleteMovie, addFavorite, showSaveBtn, year }) {

const navigate=new useNavigate()  
const fallbackUrl = "https://placehold.co/300x450/1e293b/FFFFFF?text=No+Image";
  const initialImg = Img && Img !== "N/A" ? Img : {fallbackUrl}
  const [imgSrc, setImgSrc] = useState(initialImg)
  function handleError() {
   
    if (imgSrc !== fallbackUrl) {
      setImgSrc(fallbackUrl)
    }
  }


  const BtnToDisplay = showSaveBtn ? <button onClick={(e) => {
    e.stopPropagation()
    deleteMovie(id,{Title:title})
  }} className="remove-btn save-remove-btn">Remove movie</button> : <button onClick={(e) => {
    e.stopPropagation()
    addFavorite({ imdbID: id, Title: title, Type: genre, Poster: Img, Year: year })
  }} className='save-btn save-remove-btn'>Save❤️</button>
  return (
    <div className="movie-card"   onClick={()=>{
navigate(`/movie/${id}`)
      }}
>
    
        <img src={imgSrc} alt="movie-poster" className="movie-poster"
          onError={handleError}

        />
    
      <div className="movie-info">
        <h3>{title}</h3>
        <p>{genre}</p>
        
        {BtnToDisplay}
      </div>
      
 

    </div>
     
  )


}