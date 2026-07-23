// =====================================
// CYPRUS KING ENTERPRISES
// NEW SCRIPT.JS - PART 1
// FIREBASE PRODUCTS + PRODUCT PAGE + CART
// =====================================


// ===============================
// FIREBASE IMPORT
// ===============================

import { database } from "./firebase.js";

import {
ref,
set,
push,
get,
child,
remove,
update
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";




// ===============================
// CART FUNCTIONS
// ===============================


function getCart(){

return JSON.parse(
localStorage.getItem("cartItems")
) || [];

}



function saveCart(cart){

localStorage.setItem(
"cartItems",
JSON.stringify(cart)
);

}



function updateCartCount(){

let cartCount =
document.getElementById("cart-count");


if(cartCount){

cartCount.innerHTML =
getCart().length;

}

}


updateCartCount();




// ===============================
// LOAD PRODUCTS FROM FIREBASE
// ===============================


async function getProducts(){


let snapshot =
await get(
ref(database,"products")
);



if(snapshot.exists()){

return snapshot.val();

}


return {};

}





// ===============================
// DISPLAY PRODUCTS
// ===============================


let productContainer =
document.getElementById(
"product-container"
);



async function displayProducts(){


if(!productContainer){

return;

}


let products =
await getProducts();



productContainer.innerHTML="";



Object.keys(products).forEach(function(id){


let product =
products[id];



productContainer.innerHTML += `


<div class="product-card">


<img src="${product.image}">


<h3>
${product.name}
</h3>


<p>
${product.category}
</p>


<h4>
$${product.price}
</h4>



<button onclick="openProduct('${id}')">

View Product

</button>



<button onclick="addToWishlist('${id}')">

❤️ Wishlist

</button>



</div>


`;



});


}



displayProducts();






// ===============================
// OPEN PRODUCT PAGE
// ===============================


window.openProduct = async function(id){


let products =
await getProducts();



let product =
products[id];



localStorage.setItem(
"selectedProduct",
JSON.stringify(product)
);



window.location.href =
"product.html";


}






// ===============================
// LOAD PRODUCT PAGE
// ===============================


let productTitle =
document.getElementById(
"product-name"
);



if(productTitle){


let product =
JSON.parse(
localStorage.getItem("selectedProduct")
);



if(product){


productTitle.innerHTML =
product.name;



document.getElementById(
"product-price"
).innerHTML =
"$"+product.price;



document.getElementById(
"product-description"
).innerHTML =
product.description;



document.getElementById(
"product-image"
).src =
product.image;



}


}






// ===============================
// QUANTITY SYSTEM
// ===============================


let quantity = 1;



window.increaseQuantity=function(){


quantity++;


let box =
document.getElementById("quantity");


if(box){

box.innerHTML =
quantity;

}


}




window.decreaseQuantity=function(){


if(quantity>1){

quantity--;

}


let box =
document.getElementById("quantity");


if(box){

box.innerHTML =
quantity;

}


}






// ===============================
// ADD TO CART
// ===============================


window.addProductToCart=function(){


let product =
JSON.parse(
localStorage.getItem("selectedProduct")
);



let cart =
getCart();



cart.push({

name:product.name,

price:Number(product.price),

image:product.image,

quantity:quantity

});



saveCart(cart);


updateCartCount();



alert(
"Added to cart"
);



}







// ===============================
// BUY NOW
// ===============================


window.buyNow=function(){


addProductToCart();


window.location.href =
"checkout.html";


}






// ===============================
// DISPLAY CART
// ===============================


let cartBox =
document.getElementById(
"cart-items"
);



let cartTotal =
document.getElementById(
"cart-total"
);



function loadCart(){


if(!cartBox){

return;

}



let cart =
getCart();



let total=0;



cartBox.innerHTML="";



cart.forEach(function(item,index){


let itemTotal =
item.price *
item.quantity;



total += itemTotal;



cartBox.innerHTML += `


<div class="product-card">


<img src="${item.image}">


<h3>${item.name}</h3>


<p>
Price: $${item.price}
</p>


<p>
Quantity: ${item.quantity}
</p>



<button onclick="removeFromCart(${index})">

Remove

</button>



</div>


`;


});



if(cartTotal){

cartTotal.innerHTML =
"Total: $"+total;

}


}




loadCart();





// ===============================
// REMOVE FROM CART
// ===============================


window.removeFromCart=function(index){


let cart =
getCart();



cart.splice(index,1);



saveCart(cart);



location.reload();


}

// =====================================
// CYPRUS KING ENTERPRISES
// NEW SCRIPT.JS - PART 2
// CHECKOUT + ORDERS + RECEIPT
// =====================================



// ===============================
// CHECKOUT DISPLAY
// ===============================


let checkoutBox =
document.getElementById("checkout-items");


let checkoutTotal =
document.getElementById("checkout-total");



function loadCheckout(){


if(!checkoutBox){

return;

}


let cart =
getCart();



let total = 0;


checkoutBox.innerHTML="";



cart.forEach(function(item){



let itemTotal =
item.price * item.quantity;



total += itemTotal;



checkoutBox.innerHTML += `


<div class="product-card">


<img src="${item.image}">


<h3>${item.name}</h3>


<p>
Quantity: ${item.quantity}
</p>


<p>
Price: $${item.price}
</p>


<p>
Total: $${itemTotal}
</p>


</div>


`;



});



if(checkoutTotal){

checkoutTotal.innerHTML =
"Total: $" + total;

}


}



loadCheckout();





// ===============================
// SAVE ORDER TO FIREBASE
// ===============================



let checkoutForm =
document.getElementById(
"checkout-form"
);



if(checkoutForm){


checkoutForm.addEventListener(
"submit",
async function(e){


e.preventDefault();



let name =
document.getElementById(
"customer-name"
).value;



let phone =
document.getElementById(
"customer-phone"
).value;



let address =
document.getElementById(
"customer-address"
).value;



let cart =
getCart();



let total = 0;



cart.forEach(function(item){

total +=
item.price * item.quantity;

});





let orderNumber =
"CK" +
Math.floor(
Math.random()*100000
);





let newOrder = {


orderNumber:orderNumber,


customerName:name,


phone:phone,


address:address,


products:cart,


total:total,


status:"Pending",


date:
new Date().toLocaleString()


};





// SAVE TO FIREBASE


let orderReference =
push(
ref(database,"orders")
);



await set(
orderReference,
newOrder
);





// SAVE LAST ORDER


localStorage.setItem(
"lastOrder",
JSON.stringify(newOrder)
);



localStorage.setItem(
"customerInfo",
`
Name: ${name}
Phone: ${phone}
Address: ${address}
`
);





window.location.href =
"receipt.html";



});


}






// ===============================
// RECEIPT PAGE
// ===============================



let receiptBox =
document.getElementById(
"receipt-items"
);



if(receiptBox){


let order =
JSON.parse(
localStorage.getItem("lastOrder")
);



if(order){



receiptBox.innerHTML="";



order.products.forEach(function(item){



receiptBox.innerHTML += `


<div class="receipt-item">


<img src="${item.image}">


<h3>
${item.name}
</h3>


<p>
Quantity: ${item.quantity}
</p>


<p>
Amount: $${item.price * item.quantity}
</p>


</div>


`;



});




let totalBox =
document.getElementById(
"receipt-total"
);



if(totalBox){

totalBox.innerHTML =
"Total Paid: $" + order.total;

}





let numberBox =
document.getElementById(
"receipt-number"
);



if(numberBox){

numberBox.innerHTML =
"Order No: " +
order.orderNumber;

}




let dateBox =
document.getElementById(
"receipt-date"
);



if(dateBox){

dateBox.innerHTML =
"Date: " +
order.date;

}




let customerBox =
document.getElementById(
"customer-info"
);



if(customerBox){

customerBox.innerHTML =
localStorage.getItem(
"customerInfo"
);

}



}


}






// ===============================
// WHATSAPP ORDER
// ===============================



window.sendWhatsApp=function(){


let order =
JSON.parse(
localStorage.getItem("lastOrder")
);



if(!order){

alert("No order found");

return;

}



let message =


"Hello Cyprus King Enterprises 👋\n\n" +

"New Order\n\n" +

"Order Number: " +
order.orderNumber +

"\nCustomer: " +
order.customerName +

"\nPhone: " +
order.phone +

"\n\nProducts:\n";





order.products.forEach(function(item){


message +=

"- " +
item.name +

" x" +
item.quantity +

"\n";


});



message +=

"\nTotal: $" +
order.total;



window.open(

"https://wa.me/2347045365298?text="

+

encodeURIComponent(message)

);



}






// ===============================
// SEARCH PRODUCTS
// ===============================


window.searchProducts=function(){


let input =
document.getElementById(
"search-input"
);



if(!input){

return;

}



let text =
input.value.toLowerCase();



let cards =
document.querySelectorAll(
".product-card"
);



cards.forEach(function(card){


let name =
card.querySelector("h3")
.innerText
.toLowerCase();



if(name.includes(text)){


card.style.display =
"block";


}

else{


card.style.display =
"none";


}


});


}

// =====================================
// CYPRUS KING ENTERPRISES
// NEW SCRIPT.JS - PART 3
// ADMIN + FIREBASE PRODUCTS + ORDERS
// =====================================



// ===============================
// ADMIN LOAD PRODUCTS
// ===============================


let adminProductBox =
document.getElementById(
"admin-products"
);



async function loadAdminProducts(){


if(!adminProductBox){

return;

}


let products =
await getProducts();



adminProductBox.innerHTML="";



Object.keys(products).forEach(function(id){


let product =
products[id];



adminProductBox.innerHTML += `


<div class="product-card">


<img src="${product.image}">


<h3>${product.name}</h3>


<p>${product.category}</p>


<h4>$${product.price}</h4>


<p>${product.description || ""}</p>


<button onclick="deleteProduct('${id}')">

Delete

</button>


</div>


`;


});


}



loadAdminProducts();






// ===============================
// ADD PRODUCT TO FIREBASE
// ===============================


window.addNewProduct=function(){



let name =
document.getElementById(
"product-name"
).value;



let price =
document.getElementById(
"product-price"
).value;



let category =
document.getElementById(
"product-category"
).value;



let description =
document.getElementById(
"product-description"
).value;



let image =
document.getElementById(
"product-image"
).files[0];





if(!name || !price || !category || !image){


alert(
"Please fill all fields"
);


return;


}





let reader =
new FileReader();



reader.onload = async function(e){



let product = {


name:name,


price:Number(price),


category:category,


description:description,


image:e.target.result


};





let productRef =
push(
ref(database,"products")
);



await set(
productRef,
product
);





alert(
"Product Added Successfully"
);



location.reload();



};




reader.readAsDataURL(image);



}








// ===============================
// DELETE PRODUCT
// ===============================



window.deleteProduct=async function(id){



if(
confirm("Delete this product?")
){



await remove(
ref(database,"products/"+id)
);



location.reload();



}



}








// ===============================
// LOAD ADMIN ORDERS
// ===============================



let adminOrderBox =
document.getElementById(
"admin-orders"
);





async function loadAdminOrders(){



if(!adminOrderBox){

return;

}



let snapshot =
await get(
ref(database,"orders")
);




adminOrderBox.innerHTML="";



if(!snapshot.exists()){


adminOrderBox.innerHTML =
"<h3>No orders yet</h3>";


return;


}





let orders =
snapshot.val();





Object.keys(orders).forEach(function(id){



let order =
orders[id];




let productList="";



order.products.forEach(function(item){


productList +=

item.name +
" x" +
item.quantity +
"<br>";


});






adminOrderBox.innerHTML += `



<div class="product-card">


<h3>
${order.orderNumber}
</h3>


<p>
Customer:
${order.customerName}
</p>


<p>
Phone:
${order.phone}
</p>


<p>
Address:
${order.address}
</p>


<p>
Products:
<br>
${productList}
</p>


<h4>
Total: $${order.total}
</h4>


<p>
Status:
<b>${order.status}</b>
</p>



</div>


`;



});



}



loadAdminOrders();







// ===============================
// TRACK ORDER
// ===============================



window.trackOrder=async function(){



let number =
document.getElementById(
"order-number"
).value;



let result =
document.getElementById(
"order-result"
);




let snapshot =
await get(
ref(database,"orders")
);



if(!snapshot.exists()){


result.innerHTML =
"<h3>No orders found</h3>";


return;


}





let orders =
snapshot.val();



let found=false;





Object.keys(orders).forEach(function(id){



let order =
orders[id];



if(order.orderNumber === number){



found=true;



result.innerHTML = `


<div class="product-card">


<h2>
Order Found
</h2>


<p>
Order Number:
${order.orderNumber}
</p>


<p>
Customer:
${order.customerName}
</p>


<p>
Status:
<b>${order.status}</b>
</p>


<p>
Date:
${order.date}
</p>


</div>


`;



}



});





if(!found){


result.innerHTML =
"<h3>Order not found</h3>";


}



}







// ===============================
// ADMIN LOGOUT
// ===============================


window.adminLogout=function(){



localStorage.removeItem(
"adminLogin"
);



window.location.href =
"login.html";


}
