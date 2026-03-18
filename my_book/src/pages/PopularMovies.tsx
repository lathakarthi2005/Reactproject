import React from "react"
import { movies } from "../data/movies"
import MovieCard from "../components/MovieCard"

function PopularMovies(){

return(

<div className="container mt-4">

<h2>Popular Movies</h2>

<div className="row">

{movies.slice(0,8).map(movie=>(
<MovieCard movie={movie}/>
))}

</div>

</div>

)

}

export default PopularMovies