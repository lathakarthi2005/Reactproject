import React from "react"
import { movies } from "../data/movies"
import MovieCard from "../components/MovieCard"

function ReleaseMovies(){

return(

<div className="container mt-4">

<h2>Release Movies</h2>

<div className="row">

{movies.slice(12,20).map(movie=>(
<MovieCard movie={movie}/>
))}

</div>

</div>

)

}

export default ReleaseMovies