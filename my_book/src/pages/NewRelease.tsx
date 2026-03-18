import React from "react"
import { movies } from "../data/movies"
import MovieCard from "../components/MovieCard"

function NewRelease(){

return(

<div className="container mt-4">

<h2>NewRelease</h2>

<div className="row">

{movies.slice(8,16).map(movie=>(
<MovieCard movie={movie}/>
))}

</div>

</div>

)

}

export default NewRelease