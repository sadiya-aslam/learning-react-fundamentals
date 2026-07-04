
import { Link } from "react-router-dom"
export default function MovieCard({id, title, genre, rating, Img, deleteMovie, addFavorite, showSaveBtn }) {

  const BtnToDisplay = showSaveBtn ? <button onClick={() => {
    deleteMovie(id)
  }}className='fav-btn'>Remove movie</button> : <button onClick={() => {
    addFavorite({ imdbID: id, Title: title, Type: genre, Poster: Img })
  }}className='fav-btn'>Save❤️</button>
  return (
    <div className="movie-card">
<Link to={`/movie/${id}`}>
      
      <img src={Img} alt="movie-poster" srcset="" />
      </Link>
      <h3>{title}</h3>
      <p>{genre}</p>
      {BtnToDisplay}


    </div>
  )


}