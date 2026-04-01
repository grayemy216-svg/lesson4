//selected the image that was hidden
let picture = document.querySelector("#image");
let button = document.querySelector(".button");
let hide = document.querySelector(".close");
let hide_div =document.querySelector("#close-button");

//created a function that makes the image display
function displayImage(){
    //style the image that was hidden by css to reappear
    picture.style.display="block";
    button.innerHTML="Here is a Milkshake for you";
}
// add a click event that executes the displayInage
button.addEventListener("click", displayImage)

function hideimg(){
    picture.style.display = "none";
    button.innerHTML = "view"
}
hide.addEventListener("click",hideimg);