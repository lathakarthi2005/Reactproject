import React, { useState } from "react"
import { useParams, Link } from "react-router-dom"
import { movies } from "../data/movies"
import "../styles/movieDetails.css"

function MovieDetails(){

const { id } = useParams()

const movie = movies.find(m => m.id === Number(id))

const [showTrailer,setShowTrailer] = useState(false)

return(

<div className="movie-banner">

<div className="movie-content">

<img
  src={movie?.image}
  className="movie-img"
  style={{width:"400px", height:"400px",objectFit:"cover"}}
/>

<div className="details">

<h1>{movie?.title}</h1>

<p className="rating">⭐ {movie?.rating} / 10</p>

<p>2h 30m • Action • Tamil • 300+votes </p>

<button 
className="trailer-btn"
onClick={()=>setShowTrailer(true)}
>
▶ Watch Trailer
</button>

<br/>

<Link to="/ticket" className="book-btn">
Book Tickets
</Link>

</div>

</div>

{/* Trailer iframe */}

{showTrailer && (

<div className="trailer-container">

<iframe
width="200%"
height="400"
src={movie?.trailer}
title="Movie Trailer"
frameBorder="0"
allowFullScreen
></iframe>

</div>

)}

</div>

)

}

export default MovieDetails