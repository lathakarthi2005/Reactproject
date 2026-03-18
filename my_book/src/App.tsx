import React from "react"
import { BrowserRouter,Routes,Route } from "react-router-dom"

import Navbar from "./components/Navbar"

import Login from "./pages/Login"
import Home from "./pages/Home"
import PopularMovies from "./pages/PopularMovies"
import NewRelease from "./pages/NewRelease"
import ReleaseMovies from "./pages/ReleaseMovies"
import ReReleaseMovies from "./pages/ReReleaseMovies"
import MovieDetails from "./pages/MovieDetails"
import GiftCart from "./pages/GiftCart"

import Ticket from "./pages/Ticket"

function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/home" element={<Home/>}/>
<Route path="/popular" element={<PopularMovies/>}/>
<Route path="/newrelease" element={<NewRelease/>}/>
<Route path="/release" element={<ReleaseMovies/>}/>
<Route path="/rerelease" element={<ReReleaseMovies/>}/>
<Route path="/movie/:id" element={<MovieDetails/>}/>
<Route path="/giftcart" element={<GiftCart/>}/>
<Route path="/ticket" element={<Ticket/>}/>

</Routes>

</BrowserRouter>

)

}

export default App