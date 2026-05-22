const API="http://localhost:5000/api";

function saveToken(token){
localStorage.setItem("token",token);
}

function getToken(){
return localStorage.getItem("token");
}

async function register(){

const username=document.getElementById("username").value;
const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

await fetch(API+"/auth/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({username,email,password})

});

alert("Registered");

}

async function login(){

const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

const res=await fetch(API+"/auth/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({email,password})

});

const data=await res.json();

saveToken(data.token);

window.location="products.html";

}

async function loadProducts(){

const res=await fetch(API+"/products");

const products=await res.json();

const list=document.getElementById("productList");

if(!list) return;

list.innerHTML="";

products.forEach(p=>{

list.innerHTML+=`

<div class="card">

<h3>${p.name}</h3>
<p>${p.description}</p>
<p>₹${p.price}</p>

<button onclick="addToCart('${p._id}')">
Add To Cart
</button>

</div>

`;

});

}

async function addToCart(productId){

await fetch(API+"/cart",{

method:"POST",

headers:{
"Content-Type":"application/json",
Authorization:"Bearer "+getToken()
},

body:JSON.stringify({productId})

});

alert("Added To Cart");

}

loadProducts();