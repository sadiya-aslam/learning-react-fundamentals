
import MovieCard from "./MovieCard.jsx"
import { useState, useEffect } from 'react'
import './App.css'
export default function Home({ addFavorite }) {
  const [movie, setmovie] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [userInput, setUserInput] = useState({
    title: "",
    type: "",
    year: ""
  })
  const [page, setPage] = useState(1)
  useEffect(() => {
    if (!userInput.title?.trim()) {
      setmovie([]);
      setError(null);
      return;
    }
    const timerId = setTimeout(async () => {
      try {

        setIsLoading(true)
        setError(null)
        let userSearch = `${userInput.title}`
        let safeSearch = encodeURIComponent(userSearch)
        let response = await fetch(`https://www.omdbapi.com/?apikey=c3b4c3ea&s=${safeSearch}&page=${page}&y=${userInput.year}&type=${userInput.type}`);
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
        setmovie(rawData.Search)

      }
      catch (err) {
        setError(err.message)
      }
      finally {
        setIsLoading(false)
      }
    }, 500);
    return () => { clearTimeout(timerId) }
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
  return (
    <>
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

      {isLoading ?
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

                Img={m.Poster}

                addFavorite={addFavorite}
                showSaveBtn={false}
              />
            )
          }
          )
          }
        </div>)


      }
      <footer>
        <div className="pagination-controls">
          <button onClick={() => { if (page > 0) { setPage(page => page - 1) } }}>Previouse</button>
          <span>{page}</span>
          <button onClick={() => { setPage(page => page + 1) }}>Next</button>


        </div>
      </footer>
    </>
  )
}

