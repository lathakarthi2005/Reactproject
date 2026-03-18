import React from "react"
import { movies } from "../data/movies"
import MovieCard from "../components/MovieCard"

function ReReleaseMovies(){

return(

<div className="container mt-4">

<h2>ReReleaseMovies</h2>

<div className="row">

{movies.slice(8,16).map(movie=>(
<MovieCard movie={movie}/>
))}

</div>

</div>

)

}

export default ReReleaseMovies