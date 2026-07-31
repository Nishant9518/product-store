let products = [

{
id:1,
name:"Laptop",
price:50000
},

{
id:2,
name:"Mobile",
price:25000
},

{
id:3,
name:"Headphones",
price:3000
},

{
id:4,
name:"Keyboard",
price:1500
},

{
id:5,
name:"Monitor",
price:12000
}

];

let cart=[];

function display(arr){

let data="";

arr.map(product=>{

data+=`

<div class="card">

<div>

<h3>${product.name}</h3>

<p class="price">₹ ${product.price}</p>

</div>

<button onclick="addToCart(${product.id})">

Add To Cart

</button>

</div>

`;

});

document.getElementById("products").innerHTML=data;

}

display(products);

function addToCart(id){

const product=products.find(p=>p.id===id);

cart.push(product);

updateCart();

}

function updateCart(){

const total=cart.reduce((sum,item)=>{

return sum+item.price;

},0);

document.getElementById("cartTotal").innerText=total;

}

function searchProduct(){

const text=document
.getElementById("search")
.value
.toLowerCase();

const result=products.filter(product=>

product.name
.toLowerCase()
.includes(text)

);

display(result);

}

function sortLowToHigh(){

const sorted=[...products].sort((a,b)=>a.price-b.price);

display(sorted);

}

function sortHighToLow(){

const sorted=[...products].sort((a,b)=>b.price-a.price);

display(sorted);

}

function showMostExpensive(){

const expensive=products.reduce((max,current)=>{

return current.price>max.price ? current : max;

});

display([expensive]);

}

function showAll(){

display(products);

}