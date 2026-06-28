import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'




function MoviCard({id,title,genre,rating,Img,deleteMovie,addFavorite,showSaveBtn}){

  const BtnToDisplay=showSaveBtn?<button onClick={()=>{
        deleteMovie(id)
      }}>Remove movie</button>:<button onClick={()=>{
        addFavorite({imdbID:id,Title:title,Type:genre,Poster:Img})
      }}>Save❤️</button>
  return(
    <div className="movie-card">
    <h3>{title}</h3>
      <p>{genre}</p>
      <span>⭐{rating}</span>
      <img src={Img} alt="movie-poster" srcset="" />
      {BtnToDisplay}
      
      
    </div>
    )
    
  
}


function App() {
const[movie,setmovie]=useState([])  
// const[newTitle,setNewTitle]=useState("")
// const[newGenre,setNewGenre]=useState("")
// const[newRating,setNewRating]=useState("") insert operation
const[favoriteMovie,setFavoriteMovie]=useState([])
const[isloading,setIsLoading]=useState(false)
const[error,setError]=useState(null)
const[userInput,setUserInput]=useState("")
const[showFavoriteList,setShowFavoriteList]=useState(false)
function deleteMovie(movieId){

  let deletedMovie=favoriteMovie.filter(movie=>{
    return movie.id !== movieId && movie.imdbID!==movieId
  })
  setFavoriteMovie(deletedMovie)
}


function addFavorite(favoriteMovieObj){
  const isAlreadyThere=favoriteMovie.some((movie)=>{
    return movie.imdbID===favoriteMovieObj.imdbID
    
  })
  if(isAlreadyThere){
return
    }

  setFavoriteMovie([...favoriteMovie,favoriteMovieObj])

}
//function to add new movies
// function handleAddMovie(){

//   const newMovieObject={
// id:Date.now(),title:newTitle, genre:newGenre,rating:`${newRating}/10`, Img:""  }
// setmovie([...movie,newMovieObject])
// setNewTitle("")
// setNewGenre("")
// setNewRating("")
// }

useEffect(()=>{
  if (userInput==="") {
      setmovie([]);
      setError(null);
      return;
    }
const timerId=setTimeout(async() => {
   try{
    setIsLoading(true)
    setError(null)
    let userSearch=`${userInput}`
    let safeSearch=encodeURIComponent(userSearch)
    let response=await fetch(`http://www.omdbapi.com/?s=${safeSearch}&apikey=c3b4c3ea`);
    let rawData=await response.json();
    console.log(rawData);
    if(rawData.Response==="False"){
    throw new Error(`${userSearch} Not Found`);
    
  }
    setmovie(rawData.Search)
  
  }
    catch(err){
setError(err.message)
    }
    finally{
      setIsLoading(false)
    }
}, 500);
return ()=>{clearTimeout(timerId)}
},[userInput])



const movieListTodisplay=showFavoriteList?favoriteMovie:movie

  return (
    <>
    <div className='search-bar'>
      <input type="text" value={userInput} onChange={(event)=>{setUserInput(event.target.value)}} 
    placeholder='Enter movie/series name' />
    <button onClick={()=>{
    setShowFavoriteList(!showFavoriteList)
    }}>{showFavoriteList?"Back":"Favorite List"}</button>
    {/* button to search movie  */}
    {/* <button onClick={handleSearch}>Search Movie</button> */}

    </div>
    
    {isloading && <h2 className='loading-msg'>Loading.....</h2>}
    {error && <h2 className='error-msg'>❌{error}</h2>}
    
      {!isloading && !error && (
        <div className="movie-grid">
          {movieListTodisplay.map((m) => {
            return (
              <MoviCard
                key={m.imdbID}
                id={m.imdbID}
                title={m.Title}
                genre={m.Type}
                rating="8.9"
                Img={m.Poster}
                deleteMovie={deleteMovie}
                addFavorite={addFavorite}
                showSaveBtn={showFavoriteList}
              />
            )
          })}
        </div>
      )}
    {/* xml for inserting new movie*/ }
      {/* <input type="text" placeholder='Enter movie name' value={newTitle}
      onChange={(event)=>setNewTitle(event.target.value)}/>
       <input type="text" placeholder='Enter movie genre' value={newGenre}
      onChange={(event)=>setNewGenre(event.target.value)}/>
       <input type="text" placeholder='Enter movie Rating' value={newRating}
      onChange={(event)=>setNewRating(event.target.value)}/>
      <button onClick={handleAddMovie}>Add Movie</button> */}

    </>
  )
}

export default App
