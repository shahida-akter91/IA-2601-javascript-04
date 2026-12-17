let input = document.querySelector('.input');
let button = document.querySelector('.btn');
let image = document.querySelector("img");

button.addEventListener('click', function(e){
    e.preventDefault('none');;
image.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${input.value}`
   
input.value = "";
})


let moon = document.querySelector(".moon");
let body = document.querySelector("body");
let sun = document.querySelector(".sun");

moon.addEventListener("click", function(){
body.classList.add("dark_active");

moon.classList.add('active');
sun.classList.add('active');
})

sun.addEventListener("click", function(){
body.classList.remove("dark_active");
moon.classList. remove('active')
sun.classList.remove('active')
})