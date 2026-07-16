
import MovieCard from "./MovieCard.jsx"
import { useState, useEffect,useRef } from 'react'
import './App.css'
export default function Home({ addFavorite }) {
  const [movie, setmovie] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const[totalResult,setTotalResult]=useState(0)
  const [userInput, setUserInput] = useState({
    title: "",
    type: "",
    year: ""
  })
  const [page, setPage] = useState(1)
  const fetchingTrigger=useRef(null)
  useEffect(() => {
    if (!userInput.title?.trim()) {
      setmovie([]);
      setTotalResult(0);
      setError(null);
      return;
    }
    setError(null)
    const abortController=new AbortController();
    const timerId = setTimeout(async () => {
      try {

        setIsLoading(true)
        setError(null)
        let userSearch = `${userInput.title}`
        let safeSearch = encodeURIComponent(userSearch)
        let response = await fetch(`https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${safeSearch}&page=${page}&y=${userInput.year}&type=${userInput.type}`,{signal:abortController.signal});
        let rawData = await response.json();
        console.log(rawData);
        if (rawData.Response === "False") {
          let errorMsg = `Could Not Found ${userSearch}`
          
          
          if (userInput.year !== "") {
            errorMsg += ` From the Year ${userInput.year}`
          }
          if (userInput.type !== "") {
            errorMsg += ` (Type: ${userInput.type})`
          }
          throw new Error(errorMsg);
          
        }
       let totalMovieResult=parseInt(rawData.totalResults)
       setTotalResult(totalMovieResult)
        console.log(totalMovieResult)
        if(totalResult===1){
          setError(null)
        }

        if(page===1){ 
          setmovie(rawData.Search)
          setError(null)
        }
        else{
          setmovie(preMovies=>[...preMovies,...rawData.Search])

        }

        
      }
      catch (err) {
        if(err.name==="AbortError"){
          return
        }
        setError(err.message)
      }
      finally {
        setIsLoading(false)
      }
    }, 500);
    return () => { clearTimeout(timerId)
      abortController.abort()
     }
  }, [userInput, page])

  function handleSearch(event) {
    const { name, value } = event.target
    setUserInput(prevData => {
      return {
        ...prevData,
        [name]: value
      }
    })
    setPage(1)

  }

useEffect(()=>{
  const options = {
  root: null,          
  rootMargin: '0px',   
  threshold: 0.5    
};
  const triggerobserver=new IntersectionObserver((entries)=>{
  const trigger=entries[0]
  if(trigger.isIntersecting && userInput.title!=="" && totalResult>1){
    setPage(page=>page+1)
   
  }
  },options)
  if (fetchingTrigger.current) {
    triggerobserver.observe(fetchingTrigger.current);
  }

  return(()=>{
    if(fetchingTrigger.current){
      triggerobserver.unobserve(fetchingTrigger.current)
    }
    triggerobserver.disconnect()
  })
},[userInput.title,totalResult])



  return (
    <>
    <div className="page-container">
      <div className="search-container">
        <input type="text" value={userInput.title} onChange={handleSearch}
          placeholder='Enter movie/series name' name="title" />
        <input type="text" value={userInput.year} onChange={handleSearch}
          placeholder="Enter Year" name="year" />
        <select name="type" id="movie-type" value={userInput.type} onChange={handleSearch}>
          <option value="">All</option>
          <option value="movie">Movies</option>
          <option value="series">Series</option>
        </select>
      </div>

      {error && <h2 className='error-msg'>❌{error}</h2>}

      {isLoading && page===1?
        (
          <div className="movie-grid">
            {
              [...Array(8)].map((_, index) => {
                return <div key={index} className="skeleton-card"></div>
              })
            }
          </div>
        ) : (<div className="movie-grid">
          {movie.map((m) => {
            return (
              <MovieCard
                key={m.imdbID}
                id={m.imdbID}
                title={m.Title}
                genre={m.Type}
                year={m.Year}
                Img={m.Poster}

                addFavorite={addFavorite}
                showSaveBtn={false}
              />
            )
          }
          )
          }
        </div>
        )


      }
      <div ref={fetchingTrigger} className="loading-more">{(movie.length>0 && totalResult>1)&&"Loading more Movies...."}</div>
      </div>
    </>
  )
}

