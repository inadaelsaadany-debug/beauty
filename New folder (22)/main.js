let container =document.getElementById("products")
let input =document.getElementById("search")
let allproduct =[]

fetch("https://dummyjson.com/products")

.then( function (response){

    return response .json()
})
.then( function(data){


 allproducts =data.products
 displayproducts(allproducts)
 })
 function displayproducts(products){


 container.innerHTML="";

 products.forEach (function (product){

    container.innerHTML+= `
     <div >
        <h3>${product.title}</h3>
        <img src="${product.thumbnail}" width="100px">
         <p>${product.price}</p>
    </div>
 
    `
 })
 }
input.addEventListener("input",function(){
let value = input.value.tolowercase()
let filters =allproduct.filter(function(product)
{
    return product.title.tolowercase().includes(value)

})
displayproducts(filters)


})

    
    

