import React, { useState } from "react";

function GiftCard(){

const [total,setTotal] = useState(0)

const buyCard = (price: number) => {
setTotal(total + price)
}

return(

<div className="container mt-4">

<h2>🎁 Gift Cards</h2>
<p> Gift Card To Your Friends And Family Enjoy.</p>

<h3>Total Amount : ₹{total}</h3>

<div className="gift-container">

<div className="gift-card">
<img src="https://vouchervia.com/wp-content/uploads/2024/04/gift_voucher.png" alt="gift"/>
<h4>₹500 Gift Card</h4>
<button onClick={()=>buyCard(500)}>Buy Now</button>
</div>

<div className="gift-card">
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHk7GYeG9Xe7aLNvpDMOSvbyryMwmtiJ1l4w&s" alt="gift"/>
<h4>₹1000 Gift Card</h4>
<button onClick={()=>buyCard(1000)}>Buy Now</button>
</div>

<div className="gift-card">
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwa0ka1KGhePoNu20AO646xa_vwIEitfam2w&s" alt="gift"/>
<h4>₹2000 Gift Card</h4>
<button onClick={()=>buyCard(2000)}>Buy Now</button>
</div>

</div>

</div>

)

}

export default GiftCard