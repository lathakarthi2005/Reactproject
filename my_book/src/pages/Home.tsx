import React from "react"
import { movies } from "../data/movies"
import MovieCard from "../components/MovieCard"

function Home(){

return(

<div className="container mt-4">

<h2>All Movies</h2>

<div className="row">

{movies.map(movie=>(
<MovieCard movie={movie}/>
))}

</div>

</div>

)

}

export default Home