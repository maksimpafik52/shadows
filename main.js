const theme = document.getElementById("theme");

theme.addEventListener("click", ()=>{
    document.body.classList.toggle("dark");
})

const themered = document.getElementById("theme2");

themered.addEventListener("click", ()=>{
    document.body.classList.toggle("red");
})