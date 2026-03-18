import React from "react";
import { Link } from "react-router-dom"

function MovieCard({movie}:any){

return(

<div className="col-lg-3 col-md-4 col-sm-6 mb-4">

<div className="card movie-card">

<img src={movie.image} className="card-img-top movie-img"/>

<div className="card-body text-center">

<h5>{movie.title}</h5>

<p className="rating">⭐ {movie.rating}</p>

<Link to={`/movie/${movie.id}`} className="btn btn-danger">
View Details
</Link>

</div>

</div>

</div>

)

}

export default MovieCard