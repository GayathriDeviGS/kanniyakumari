document.addEventListener("DOMContentLoaded", function () {

fetch("nav.html")
.then(response => response.text())
.then(data => {
document.getElementById("menu").innerHTML = data;
})
.catch(err => console.log(err));

let items =document.querySelectorAll(".about-item");

items.forEach(item=>{

let img=item.querySelector("img");

let desc=item.querySelector(".description");

let clickText=item.querySelector(".click-text");

img.addEventListener("click",function(){




document.querySelectorAll(".description")

.forEach(d=>d.style.display="none");

 

document.querySelectorAll(".click-text")

.forEach(t=>t.style.display="block");




desc.style.display="block";

if(clickText){

clickText.style.display="none";

}

});

});



let cultureitems = document.querySelectorAll(".culture-item");

cultureitems.forEach(item => {

let img = item.querySelector("img");
let desc = item.querySelector(".description");
let clickText = item.querySelector(".click-text");

img.addEventListener("click", function () {




document.querySelectorAll(".description")
.forEach(d => d.style.display = "none");




document.querySelectorAll(".click-text")
.forEach(t => t.style.display = "block");




desc.style.display = "block";




if(clickText){
clickText.style.display = "none";
}

});

});







let modal = document.getElementById("spotModal");

let closeBtn = document.querySelector(".close-btn");

if(closeBtn){

closeBtn.onclick = function(){

modal.style.display="none";

};

}




window.onclick = function(event){

if(event.target == modal){

modal.style.display="none";

}

};

});





function openSpot(title,image,description){

document.getElementById("spotModal").style.display="block";

document.getElementById("modalTitle").innerText=title;

document.getElementById("modalImage").src=image;

document.getElementById("modalDescription").innerText=description;

}





function validateForm(){

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let message=document.getElementById("message").value.trim();

if(name===""||email===""||message===""){

alert("Please fill all fields!");

return false;

}

alert("Form submitted successfully!");

return true;

}