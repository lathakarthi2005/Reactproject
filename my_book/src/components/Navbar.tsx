import React from "react";
import { Link } from "react-router-dom"

function Navbar(){

return(

<nav className="navbar navbar-dark bg-dark navbar-expand-lg">

<div className="container">
<center>
<Link className="navbar-brand" to="/home">
 🎬BookMyShow
</Link>
</center>

<div>

<Link className="btn btn-light me-2" to="/home">Home</Link>



<Link className="btn btn-light me-2" to="/newrelease">NewRelease</Link>

<Link className="btn btn-light me-2" to="/release">Release</Link>

<Link className="btn btn-light me-2" to="/rerelease">Re-Release</Link>
<Link className="btn btn-light me-2" to="/popular">Popular</Link>

<Link className="btn btn-light me-2" to="/giftcart">GiftCart</Link>

<Link className="btn btn-light me-2" to="/">Login</Link>

</div>

</div>

</nav>

)

}

export default Navbar

