window.addEventListener("scroll", function(){

let comidas = document.querySelectorAll(".comida");

let trigger = window.innerHeight * 0.85;

comidas.forEach(comida =>{

let top = comida.getBoundingClientRect().top;

if(top < trigger){

comida.classList.add("show");

}

})

})